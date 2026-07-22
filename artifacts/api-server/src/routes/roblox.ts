/**
 * Roblox API proxy routes — mirrors kingstrom.my.id endpoints.
 * Routes are mounted at root (outside /api) to match original URL structure.
 *
 *  GET  /gunung_api.php?action=list  — proxied + cached route list
 *  GET  /secure_script_api.php?key=KEY&mode=auto — validate key, proxy Lua script
 *  POST /api.php                     — key validation JSON endpoint (called by the Lua script)
 */
import { Router } from "express";
import https from "https";
import { db } from "@workspace/db";
import { keysTable, settingsTable, activityLogsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router = Router();

const UPSTREAM = "https://kingstrom.my.id";
const FREE_KEY = "FREE-ACCESS-2026";
const SCRIPT_NAME = "race";

// ── In-memory caches ─────────────────────────────────────────────────────────

let gunungCache: string | null = null;
let gunungCacheAt = 0;
const GUNUNG_TTL_MS = 5 * 60 * 1000; // 5 minutes

const scriptCache = new Map<string, { body: string; at: number }>();
const SCRIPT_TTL_MS = 30 * 60 * 1000; // 30 minutes

// ── Helpers ───────────────────────────────────────────────────────────────────

function httpsGet(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "User-Agent": "MDW-Panel/1.0" } }, (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (c: Buffer) => chunks.push(c));
        res.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
        res.on("error", reject);
      })
      .on("error", reject);
  });
}

/** Fetch & cache admin settings for ONIUM master keys. */
async function getAdminKey(settingKey: string, fallback: string): Promise<string> {
  try {
    const rows = await db
      .select()
      .from(settingsTable)
      .where(eq(settingsTable.key, settingKey))
      .limit(1);
    return rows[0]?.value || fallback;
  } catch {
    return fallback;
  }
}

/** Patch the fetched Lua script to point API calls at our server. */
function patchScript(lua: string, ourBase: string): string {
  // Replace the API_BASE_URL so key validation + gunung list hit our server
  return lua.replace(
    /local API_BASE_URL\s*=\s*["']https:\/\/kingstrom\.my\.id["']/,
    `local API_BASE_URL  = "${ourBase}"`,
  );
}

/** Derive the public base URL from the incoming request. */
function baseUrl(req: import("express").Request): string {
  const host = (req.headers["x-forwarded-host"] as string) || req.get("host") || "";
  const proto = (req.headers["x-forwarded-proto"] as string) || req.protocol || "https";
  return `${proto}://${host}`;
}

// ── Background refresh for gunung cache ──────────────────────────────────────

async function refreshGunungCache(): Promise<void> {
  try {
    const body = await httpsGet(`${UPSTREAM}/gunung_api.php?action=list`);
    if (body && body.length > 10) {
      gunungCache = body;
      gunungCacheAt = Date.now();
    }
  } catch {
    // keep stale cache on error
  }
}

// Warm cache at startup and refresh every 5 minutes
refreshGunungCache();
setInterval(refreshGunungCache, GUNUNG_TTL_MS);

// ── Routes ────────────────────────────────────────────────────────────────────

/**
 * GET /gunung_api.php?action=list
 * Returns the gunung (route) list, served from cache and auto-refreshed.
 */
router.get("/gunung_api.php", async (req, res) => {
  const action = req.query.action as string | undefined;
  if (action !== "list") {
    res.status(400).json({ error: "Only action=list is supported" });
    return;
  }

  if (!gunungCache || Date.now() - gunungCacheAt > GUNUNG_TTL_MS) {
    await refreshGunungCache();
  }

  if (!gunungCache) {
    res.status(502).json({ error: "Gagal mengambil daftar gunung dari upstream" });
    return;
  }

  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.send(gunungCache);
});

/**
 * GET /secure_script_api.php?key=KEY&mode=auto
 * Validates KEY against the DB. If valid VIP Roblox key, proxies the Lua
 * script from kingstrom.my.id (using admin credentials) and patches
 * API_BASE_URL so all script calls come back to our server.
 */
router.get("/secure_script_api.php", async (req, res) => {
  const key = (req.query.key as string) ?? "";
  const mode = (req.query.mode as string) ?? "";
  const ip =
    (req.headers["x-forwarded-for"] as string)?.split(",")[0] ??
    req.socket.remoteAddress ??
    "";

  if (!key || mode !== "auto") {
    res.status(400).send("-- error: missing key or mode");
    return;
  }

  // ── Validate key — VIP only, FREE key not accepted here ──────────────────
  if (key === FREE_KEY) {
    res.status(403).send('-- error: endpoint ini hanya untuk key VIP\nreturn');
    return;
  }

  let isValid = false;

  try {
    const rows = await db
      .select()
      .from(keysTable)
      .where(and(eq(keysTable.key, key), eq(keysTable.game, "roblox")))
      .limit(1);

    if (rows.length) {
      const k = rows[0];
      if (k.status === "active" && k.tier === "vip" && (!k.expiresAt || k.expiresAt > new Date())) {
        isValid = true;
        await db
          .update(keysTable)
          .set({ lastUsedAt: new Date() })
          .where(eq(keysTable.id, k.id));
      }
    }
  } catch {
    res.status(500).send("-- error: database error");
    return;
  }

  if (!isValid) {
    await db
      .insert(activityLogsTable)
      .values({
        action: "script_load",
        key,
        game: "roblox",
        success: false,
        ipAddress: ip,
        reason: "Invalid, expired, or non-VIP key",
      })
      .catch(() => {});
    res.status(403).send('-- error: key tidak valid, expired, atau bukan VIP\nreturn');
    return;
  }

  // ── Fetch script from upstream ────────────────────────────────────────────
  const cacheKey = "script_vip";
  const cached = scriptCache.get(cacheKey);
  let lua: string;

  if (cached && Date.now() - cached.at < SCRIPT_TTL_MS) {
    lua = cached.body;
  } else {
    try {
      const adminKey = await getAdminKey(
        "roblox_admin_key_main",
        "ONIUM_17A5C87C52EF1F5D",
      );
      lua = await httpsGet(`${UPSTREAM}/secure_script_api.php?key=${adminKey}&mode=auto`);
      scriptCache.set(cacheKey, { body: lua, at: Date.now() });
    } catch {
      res.status(502).send("-- error: gagal mengambil script dari upstream");
      return;
    }
  }

  // ── Patch API_BASE_URL to point back at our server ────────────────────────
  const patched = patchScript(lua, baseUrl(req));

  await db
    .insert(activityLogsTable)
    .values({
      action: "script_load",
      key,
      game: "roblox",
      success: true,
      ipAddress: ip,
      reason: null,
    })
    .catch(() => {});

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.send(patched);
});

/**
 * POST /api.php
 * Key validation endpoint called by the Lua script (validateKeyWithAPI).
 * Expects JSON body: { action, key, deviceId, script_name, ... }
 * Returns: { valid, key_type, remainingDays, script_name } | { valid: false, error }
 */
router.post("/api.php", async (req, res) => {
  const { action, key, script_name } = req.body as Record<string, string>;
  const ip =
    (req.headers["x-forwarded-for"] as string)?.split(",")[0] ??
    req.socket.remoteAddress ??
    "";

  if (action !== "validate" || !key) {
    res.json({ valid: false, error: "Invalid request" });
    return;
  }

  // Free key — always valid, no DB lookup needed
  if (key === FREE_KEY) {
    res.json({
      valid: true,
      key_type: "free",
      remainingDays: 365,
      script_name: SCRIPT_NAME,
    });
    return;
  }

  try {
    const rows = await db
      .select()
      .from(keysTable)
      .where(and(eq(keysTable.key, key), eq(keysTable.game, "roblox")))
      .limit(1);

    if (!rows.length) {
      await db
        .insert(activityLogsTable)
        .values({ action: "validate", key, game: "roblox", success: false, ipAddress: ip, reason: "Key tidak ditemukan" })
        .catch(() => {});
      res.json({ valid: false, error: "Key tidak ditemukan!" });
      return;
    }

    const k = rows[0];

    if (k.status === "banned") {
      res.json({ valid: false, error: "Key telah dibanned!" });
      return;
    }

    if (k.status === "expired" || (k.expiresAt && k.expiresAt < new Date())) {
      if (k.status !== "expired") {
        await db.update(keysTable).set({ status: "expired" }).where(eq(keysTable.id, k.id));
      }
      res.json({ valid: false, error: "Key telah expired! Harap perbarui key Anda." });
      return;
    }

    // Validate script_name if provided
    if (script_name && script_name !== SCRIPT_NAME && script_name !== "all") {
      res.json({
        valid: false,
        error: `Key ini untuk script ${SCRIPT_NAME}. Tidak bisa digunakan di script "${script_name}".`,
      });
      return;
    }

    const remainingMs = k.expiresAt ? k.expiresAt.getTime() - Date.now() : 0;
    const remainingDays = k.expiresAt ? Math.ceil(remainingMs / 86400000) : k.duration;

    await db
      .update(keysTable)
      .set({ lastUsedAt: new Date() })
      .where(eq(keysTable.id, k.id));

    await db
      .insert(activityLogsTable)
      .values({ action: "validate", key, game: "roblox", success: true, ipAddress: ip, reason: null })
      .catch(() => {});

    res.json({
      valid: true,
      key_type: k.tier,
      remainingDays,
      script_name: SCRIPT_NAME,
    });
  } catch (err) {
    res.status(500).json({ valid: false, error: "Server error" });
  }
});

export default router;
