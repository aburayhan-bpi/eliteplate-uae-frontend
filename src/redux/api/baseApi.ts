// /**
//  * Base API Configuration using Redux Toolkit Query
//  *
//  * This file sets up the base API configuration with:
//  * - Automatic token management
//  * - Request/response interceptors
//  * - Error handling
//  * - Retry logic
//  * - Cache management
//  */

/**
 * Base API Configuration using Redux Toolkit Query
 */
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";
import { logout, setTokens } from "../features/user/authSlice";
import type { RootState } from "../store";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState;
    const token = state.auth.accessToken || Cookies.get("accessToken");
    // if (token) headers.set("Authorization", `Bearer ${token}`);
    if (token) headers.set("Authorization", `${token}`);
    return headers;
  },
});

// token refresh with wrapper
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    const state = api.getState() as RootState;
    const refreshToken = state.auth.refreshToken || Cookies.get("refreshToken");

    if (refreshToken) {
      const refreshResult = await rawBaseQuery(
        { url: "/auth/refresh", method: "POST", body: { refreshToken } },
        api,
        extraOptions
      );

      if (refreshResult.data) {
        const newTokens = refreshResult.data as {
          accessToken: string;
          refreshToken?: string;
        };
        api.dispatch(setTokens(newTokens));
        // Retry original
        result = await rawBaseQuery(args, api, extraOptions);
      } else {
        api.dispatch(logout());
        if (typeof window !== "undefined") window.location.href = "/auth/login";
      }
    } else {
      api.dispatch(logout());
      if (typeof window !== "undefined") window.location.href = "/auth/login";
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["User", "Plates", "ActivePlates", "ExpirePlates"],
  keepUnusedDataFor: 120,
  refetchOnMountOrArgChange: 120,
  refetchOnReconnect: true,
  endpoints: () => ({}),
});

export default baseApi;
