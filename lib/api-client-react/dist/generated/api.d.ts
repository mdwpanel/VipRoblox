import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { ActivityLog, AuthResponse, BulkKeyInput, ChatMessage, DashboardStats, ErrorResponse, Game, GameInput, GameUpdate, GetChatMessagesParams, GetRecentActivityParams, HealthStatus, InviteCodeInput, InviteCodeResponse, KeyInput, KeyListResponse, KeyUpdate, LicenseKey, ListKeysParams, ListUsersParams, LoginInput, RegisterInput, SendMessageInput, SuccessResponse, User, UserListResponse, UserUpdate } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * @summary Health check
 */
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getRegisterUrl: () => string;
/**
 * @summary Register a new user account
 */
export declare const register: (registerInput: RegisterInput, options?: RequestInit) => Promise<AuthResponse>;
export declare const getRegisterMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof register>>, TError, {
        data: BodyType<RegisterInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof register>>, TError, {
    data: BodyType<RegisterInput>;
}, TContext>;
export type RegisterMutationResult = NonNullable<Awaited<ReturnType<typeof register>>>;
export type RegisterMutationBody = BodyType<RegisterInput>;
export type RegisterMutationError = ErrorType<ErrorResponse>;
/**
* @summary Register a new user account
*/
export declare const useRegister: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof register>>, TError, {
        data: BodyType<RegisterInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof register>>, TError, {
    data: BodyType<RegisterInput>;
}, TContext>;
export declare const getLoginUrl: () => string;
/**
 * @summary Login with username and password
 */
export declare const login: (loginInput: LoginInput, options?: RequestInit) => Promise<AuthResponse>;
export declare const getLoginMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof login>>, TError, {
        data: BodyType<LoginInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof login>>, TError, {
    data: BodyType<LoginInput>;
}, TContext>;
export type LoginMutationResult = NonNullable<Awaited<ReturnType<typeof login>>>;
export type LoginMutationBody = BodyType<LoginInput>;
export type LoginMutationError = ErrorType<ErrorResponse>;
/**
* @summary Login with username and password
*/
export declare const useLogin: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof login>>, TError, {
        data: BodyType<LoginInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof login>>, TError, {
    data: BodyType<LoginInput>;
}, TContext>;
export declare const getLogoutUrl: () => string;
/**
 * @summary Logout current session
 */
export declare const logout: (options?: RequestInit) => Promise<SuccessResponse>;
export declare const getLogoutMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof logout>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof logout>>, TError, void, TContext>;
export type LogoutMutationResult = NonNullable<Awaited<ReturnType<typeof logout>>>;
export type LogoutMutationError = ErrorType<unknown>;
/**
* @summary Logout current session
*/
export declare const useLogout: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof logout>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof logout>>, TError, void, TContext>;
export declare const getGetMeUrl: () => string;
/**
 * @summary Get current user profile
 */
export declare const getMe: (options?: RequestInit) => Promise<User>;
export declare const getGetMeQueryKey: () => readonly ["/api/auth/me"];
export declare const getGetMeQueryOptions: <TData = Awaited<ReturnType<typeof getMe>>, TError = ErrorType<ErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMe>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMe>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMeQueryResult = NonNullable<Awaited<ReturnType<typeof getMe>>>;
export type GetMeQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get current user profile
 */
export declare function useGetMe<TData = Awaited<ReturnType<typeof getMe>>, TError = ErrorType<ErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMe>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListKeysUrl: (params?: ListKeysParams) => string;
/**
 * @summary List all license keys (admin)
 */
export declare const listKeys: (params?: ListKeysParams, options?: RequestInit) => Promise<KeyListResponse>;
export declare const getListKeysQueryKey: (params?: ListKeysParams) => readonly ["/api/keys", ...ListKeysParams[]];
export declare const getListKeysQueryOptions: <TData = Awaited<ReturnType<typeof listKeys>>, TError = ErrorType<unknown>>(params?: ListKeysParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listKeys>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listKeys>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListKeysQueryResult = NonNullable<Awaited<ReturnType<typeof listKeys>>>;
export type ListKeysQueryError = ErrorType<unknown>;
/**
 * @summary List all license keys (admin)
 */
export declare function useListKeys<TData = Awaited<ReturnType<typeof listKeys>>, TError = ErrorType<unknown>>(params?: ListKeysParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listKeys>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateKeyUrl: () => string;
/**
 * @summary Generate a new license key (admin)
 */
export declare const createKey: (keyInput: KeyInput, options?: RequestInit) => Promise<LicenseKey>;
export declare const getCreateKeyMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createKey>>, TError, {
        data: BodyType<KeyInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createKey>>, TError, {
    data: BodyType<KeyInput>;
}, TContext>;
export type CreateKeyMutationResult = NonNullable<Awaited<ReturnType<typeof createKey>>>;
export type CreateKeyMutationBody = BodyType<KeyInput>;
export type CreateKeyMutationError = ErrorType<unknown>;
/**
* @summary Generate a new license key (admin)
*/
export declare const useCreateKey: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createKey>>, TError, {
        data: BodyType<KeyInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createKey>>, TError, {
    data: BodyType<KeyInput>;
}, TContext>;
export declare const getGetKeyUrl: (id: number) => string;
/**
 * @summary Get a specific license key
 */
export declare const getKey: (id: number, options?: RequestInit) => Promise<LicenseKey>;
export declare const getGetKeyQueryKey: (id: number) => readonly [`/api/keys/${number}`];
export declare const getGetKeyQueryOptions: <TData = Awaited<ReturnType<typeof getKey>>, TError = ErrorType<ErrorResponse>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getKey>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getKey>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetKeyQueryResult = NonNullable<Awaited<ReturnType<typeof getKey>>>;
export type GetKeyQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get a specific license key
 */
export declare function useGetKey<TData = Awaited<ReturnType<typeof getKey>>, TError = ErrorType<ErrorResponse>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getKey>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateKeyUrl: (id: number) => string;
/**
 * @summary Update a license key (admin)
 */
export declare const updateKey: (id: number, keyUpdate: KeyUpdate, options?: RequestInit) => Promise<LicenseKey>;
export declare const getUpdateKeyMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateKey>>, TError, {
        id: number;
        data: BodyType<KeyUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateKey>>, TError, {
    id: number;
    data: BodyType<KeyUpdate>;
}, TContext>;
export type UpdateKeyMutationResult = NonNullable<Awaited<ReturnType<typeof updateKey>>>;
export type UpdateKeyMutationBody = BodyType<KeyUpdate>;
export type UpdateKeyMutationError = ErrorType<unknown>;
/**
* @summary Update a license key (admin)
*/
export declare const useUpdateKey: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateKey>>, TError, {
        id: number;
        data: BodyType<KeyUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateKey>>, TError, {
    id: number;
    data: BodyType<KeyUpdate>;
}, TContext>;
export declare const getDeleteKeyUrl: (id: number) => string;
/**
 * @summary Delete a license key (admin)
 */
export declare const deleteKey: (id: number, options?: RequestInit) => Promise<SuccessResponse>;
export declare const getDeleteKeyMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteKey>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteKey>>, TError, {
    id: number;
}, TContext>;
export type DeleteKeyMutationResult = NonNullable<Awaited<ReturnType<typeof deleteKey>>>;
export type DeleteKeyMutationError = ErrorType<unknown>;
/**
* @summary Delete a license key (admin)
*/
export declare const useDeleteKey: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteKey>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteKey>>, TError, {
    id: number;
}, TContext>;
export declare const getBulkCreateKeysUrl: () => string;
/**
 * @summary Generate multiple license keys at once (admin)
 */
export declare const bulkCreateKeys: (bulkKeyInput: BulkKeyInput, options?: RequestInit) => Promise<LicenseKey[]>;
export declare const getBulkCreateKeysMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof bulkCreateKeys>>, TError, {
        data: BodyType<BulkKeyInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof bulkCreateKeys>>, TError, {
    data: BodyType<BulkKeyInput>;
}, TContext>;
export type BulkCreateKeysMutationResult = NonNullable<Awaited<ReturnType<typeof bulkCreateKeys>>>;
export type BulkCreateKeysMutationBody = BodyType<BulkKeyInput>;
export type BulkCreateKeysMutationError = ErrorType<unknown>;
/**
* @summary Generate multiple license keys at once (admin)
*/
export declare const useBulkCreateKeys: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof bulkCreateKeys>>, TError, {
        data: BodyType<BulkKeyInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof bulkCreateKeys>>, TError, {
    data: BodyType<BulkKeyInput>;
}, TContext>;
export declare const getGetMyKeysUrl: () => string;
/**
 * @summary Get keys for the logged-in user
 */
export declare const getMyKeys: (options?: RequestInit) => Promise<LicenseKey[]>;
export declare const getGetMyKeysQueryKey: () => readonly ["/api/keys/my"];
export declare const getGetMyKeysQueryOptions: <TData = Awaited<ReturnType<typeof getMyKeys>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyKeys>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMyKeys>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMyKeysQueryResult = NonNullable<Awaited<ReturnType<typeof getMyKeys>>>;
export type GetMyKeysQueryError = ErrorType<unknown>;
/**
 * @summary Get keys for the logged-in user
 */
export declare function useGetMyKeys<TData = Awaited<ReturnType<typeof getMyKeys>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyKeys>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListUsersUrl: (params?: ListUsersParams) => string;
/**
 * @summary List all users (admin)
 */
export declare const listUsers: (params?: ListUsersParams, options?: RequestInit) => Promise<UserListResponse>;
export declare const getListUsersQueryKey: (params?: ListUsersParams) => readonly ["/api/users", ...ListUsersParams[]];
export declare const getListUsersQueryOptions: <TData = Awaited<ReturnType<typeof listUsers>>, TError = ErrorType<unknown>>(params?: ListUsersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listUsers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listUsers>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListUsersQueryResult = NonNullable<Awaited<ReturnType<typeof listUsers>>>;
export type ListUsersQueryError = ErrorType<unknown>;
/**
 * @summary List all users (admin)
 */
export declare function useListUsers<TData = Awaited<ReturnType<typeof listUsers>>, TError = ErrorType<unknown>>(params?: ListUsersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listUsers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetUserUrl: (id: number) => string;
/**
 * @summary Get a specific user (admin)
 */
export declare const getUser: (id: number, options?: RequestInit) => Promise<User>;
export declare const getGetUserQueryKey: (id: number) => readonly [`/api/users/${number}`];
export declare const getGetUserQueryOptions: <TData = Awaited<ReturnType<typeof getUser>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getUser>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getUser>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetUserQueryResult = NonNullable<Awaited<ReturnType<typeof getUser>>>;
export type GetUserQueryError = ErrorType<unknown>;
/**
 * @summary Get a specific user (admin)
 */
export declare function useGetUser<TData = Awaited<ReturnType<typeof getUser>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getUser>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateUserUrl: (id: number) => string;
/**
 * @summary Update a user (admin)
 */
export declare const updateUser: (id: number, userUpdate: UserUpdate, options?: RequestInit) => Promise<User>;
export declare const getUpdateUserMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateUser>>, TError, {
        id: number;
        data: BodyType<UserUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateUser>>, TError, {
    id: number;
    data: BodyType<UserUpdate>;
}, TContext>;
export type UpdateUserMutationResult = NonNullable<Awaited<ReturnType<typeof updateUser>>>;
export type UpdateUserMutationBody = BodyType<UserUpdate>;
export type UpdateUserMutationError = ErrorType<unknown>;
/**
* @summary Update a user (admin)
*/
export declare const useUpdateUser: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateUser>>, TError, {
        id: number;
        data: BodyType<UserUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateUser>>, TError, {
    id: number;
    data: BodyType<UserUpdate>;
}, TContext>;
export declare const getDeleteUserUrl: (id: number) => string;
/**
 * @summary Delete a user (admin)
 */
export declare const deleteUser: (id: number, options?: RequestInit) => Promise<SuccessResponse>;
export declare const getDeleteUserMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteUser>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteUser>>, TError, {
    id: number;
}, TContext>;
export type DeleteUserMutationResult = NonNullable<Awaited<ReturnType<typeof deleteUser>>>;
export type DeleteUserMutationError = ErrorType<unknown>;
/**
* @summary Delete a user (admin)
*/
export declare const useDeleteUser: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteUser>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteUser>>, TError, {
    id: number;
}, TContext>;
export declare const getListGamesUrl: () => string;
/**
 * @summary List all supported games
 */
export declare const listGames: (options?: RequestInit) => Promise<Game[]>;
export declare const getListGamesQueryKey: () => readonly ["/api/games"];
export declare const getListGamesQueryOptions: <TData = Awaited<ReturnType<typeof listGames>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listGames>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listGames>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListGamesQueryResult = NonNullable<Awaited<ReturnType<typeof listGames>>>;
export type ListGamesQueryError = ErrorType<unknown>;
/**
 * @summary List all supported games
 */
export declare function useListGames<TData = Awaited<ReturnType<typeof listGames>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listGames>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateGameUrl: () => string;
/**
 * @summary Create a new game (admin)
 */
export declare const createGame: (gameInput: GameInput, options?: RequestInit) => Promise<Game>;
export declare const getCreateGameMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createGame>>, TError, {
        data: BodyType<GameInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createGame>>, TError, {
    data: BodyType<GameInput>;
}, TContext>;
export type CreateGameMutationResult = NonNullable<Awaited<ReturnType<typeof createGame>>>;
export type CreateGameMutationBody = BodyType<GameInput>;
export type CreateGameMutationError = ErrorType<unknown>;
/**
* @summary Create a new game (admin)
*/
export declare const useCreateGame: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createGame>>, TError, {
        data: BodyType<GameInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createGame>>, TError, {
    data: BodyType<GameInput>;
}, TContext>;
export declare const getUpdateGameUrl: (id: number) => string;
/**
 * @summary Update a game (admin)
 */
export declare const updateGame: (id: number, gameUpdate: GameUpdate, options?: RequestInit) => Promise<Game>;
export declare const getUpdateGameMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateGame>>, TError, {
        id: number;
        data: BodyType<GameUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateGame>>, TError, {
    id: number;
    data: BodyType<GameUpdate>;
}, TContext>;
export type UpdateGameMutationResult = NonNullable<Awaited<ReturnType<typeof updateGame>>>;
export type UpdateGameMutationBody = BodyType<GameUpdate>;
export type UpdateGameMutationError = ErrorType<unknown>;
/**
* @summary Update a game (admin)
*/
export declare const useUpdateGame: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateGame>>, TError, {
        id: number;
        data: BodyType<GameUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateGame>>, TError, {
    id: number;
    data: BodyType<GameUpdate>;
}, TContext>;
export declare const getDeleteGameUrl: (id: number) => string;
/**
 * @summary Delete a game (admin)
 */
export declare const deleteGame: (id: number, options?: RequestInit) => Promise<SuccessResponse>;
export declare const getDeleteGameMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteGame>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteGame>>, TError, {
    id: number;
}, TContext>;
export type DeleteGameMutationResult = NonNullable<Awaited<ReturnType<typeof deleteGame>>>;
export type DeleteGameMutationError = ErrorType<unknown>;
/**
* @summary Delete a game (admin)
*/
export declare const useDeleteGame: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteGame>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteGame>>, TError, {
    id: number;
}, TContext>;
export declare const getGetDashboardStatsUrl: () => string;
/**
 * @summary Get dashboard statistics overview
 */
export declare const getDashboardStats: (options?: RequestInit) => Promise<DashboardStats>;
export declare const getGetDashboardStatsQueryKey: () => readonly ["/api/stats/dashboard"];
export declare const getGetDashboardStatsQueryOptions: <TData = Awaited<ReturnType<typeof getDashboardStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDashboardStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getDashboardStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetDashboardStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getDashboardStats>>>;
export type GetDashboardStatsQueryError = ErrorType<unknown>;
/**
 * @summary Get dashboard statistics overview
 */
export declare function useGetDashboardStats<TData = Awaited<ReturnType<typeof getDashboardStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDashboardStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetRecentActivityUrl: (params?: GetRecentActivityParams) => string;
/**
 * @summary Get recent login/connect activity feed
 */
export declare const getRecentActivity: (params?: GetRecentActivityParams, options?: RequestInit) => Promise<ActivityLog[]>;
export declare const getGetRecentActivityQueryKey: (params?: GetRecentActivityParams) => readonly ["/api/stats/activity", ...GetRecentActivityParams[]];
export declare const getGetRecentActivityQueryOptions: <TData = Awaited<ReturnType<typeof getRecentActivity>>, TError = ErrorType<unknown>>(params?: GetRecentActivityParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRecentActivity>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getRecentActivity>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetRecentActivityQueryResult = NonNullable<Awaited<ReturnType<typeof getRecentActivity>>>;
export type GetRecentActivityQueryError = ErrorType<unknown>;
/**
 * @summary Get recent login/connect activity feed
 */
export declare function useGetRecentActivity<TData = Awaited<ReturnType<typeof getRecentActivity>>, TError = ErrorType<unknown>>(params?: GetRecentActivityParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRecentActivity>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetChatMessagesUrl: (params?: GetChatMessagesParams) => string;
/**
 * @summary Get recent chat messages
 */
export declare const getChatMessages: (params?: GetChatMessagesParams, options?: RequestInit) => Promise<ChatMessage[]>;
export declare const getGetChatMessagesQueryKey: (params?: GetChatMessagesParams) => readonly ["/api/chat/messages", ...GetChatMessagesParams[]];
export declare const getGetChatMessagesQueryOptions: <TData = Awaited<ReturnType<typeof getChatMessages>>, TError = ErrorType<unknown>>(params?: GetChatMessagesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getChatMessages>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getChatMessages>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetChatMessagesQueryResult = NonNullable<Awaited<ReturnType<typeof getChatMessages>>>;
export type GetChatMessagesQueryError = ErrorType<unknown>;
/**
 * @summary Get recent chat messages
 */
export declare function useGetChatMessages<TData = Awaited<ReturnType<typeof getChatMessages>>, TError = ErrorType<unknown>>(params?: GetChatMessagesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getChatMessages>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSendChatMessageUrl: () => string;
/**
 * @summary Send a chat message
 */
export declare const sendChatMessage: (sendMessageInput: SendMessageInput, options?: RequestInit) => Promise<ChatMessage>;
export declare const getSendChatMessageMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendChatMessage>>, TError, {
        data: BodyType<SendMessageInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof sendChatMessage>>, TError, {
    data: BodyType<SendMessageInput>;
}, TContext>;
export type SendChatMessageMutationResult = NonNullable<Awaited<ReturnType<typeof sendChatMessage>>>;
export type SendChatMessageMutationBody = BodyType<SendMessageInput>;
export type SendChatMessageMutationError = ErrorType<void>;
/**
* @summary Send a chat message
*/
export declare const useSendChatMessage: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendChatMessage>>, TError, {
        data: BodyType<SendMessageInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof sendChatMessage>>, TError, {
    data: BodyType<SendMessageInput>;
}, TContext>;
export declare const getGetInviteCodeUrl: () => string;
/**
 * @summary Get current invite code (admin only)
 */
export declare const getInviteCode: (options?: RequestInit) => Promise<InviteCodeResponse>;
export declare const getGetInviteCodeQueryKey: () => readonly ["/api/settings/invite-code"];
export declare const getGetInviteCodeQueryOptions: <TData = Awaited<ReturnType<typeof getInviteCode>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getInviteCode>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getInviteCode>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetInviteCodeQueryResult = NonNullable<Awaited<ReturnType<typeof getInviteCode>>>;
export type GetInviteCodeQueryError = ErrorType<void>;
/**
 * @summary Get current invite code (admin only)
 */
export declare function useGetInviteCode<TData = Awaited<ReturnType<typeof getInviteCode>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getInviteCode>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateInviteCodeUrl: () => string;
/**
 * @summary Update invite code (admin only)
 */
export declare const updateInviteCode: (inviteCodeInput: InviteCodeInput, options?: RequestInit) => Promise<InviteCodeResponse>;
export declare const getUpdateInviteCodeMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateInviteCode>>, TError, {
        data: BodyType<InviteCodeInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateInviteCode>>, TError, {
    data: BodyType<InviteCodeInput>;
}, TContext>;
export type UpdateInviteCodeMutationResult = NonNullable<Awaited<ReturnType<typeof updateInviteCode>>>;
export type UpdateInviteCodeMutationBody = BodyType<InviteCodeInput>;
export type UpdateInviteCodeMutationError = ErrorType<void>;
/**
* @summary Update invite code (admin only)
*/
export declare const useUpdateInviteCode: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateInviteCode>>, TError, {
        data: BodyType<InviteCodeInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateInviteCode>>, TError, {
    data: BodyType<InviteCodeInput>;
}, TContext>;
export {};
//# sourceMappingURL=api.d.ts.map