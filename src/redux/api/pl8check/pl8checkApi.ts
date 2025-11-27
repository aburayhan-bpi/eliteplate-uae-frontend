import { IPL8CheckPayload, IPL8CheckResponse } from "@/types/global";
import baseApi from "../baseApi";

const pl8checkApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    pl8Check: builder.mutation<IPL8CheckResponse, IPL8CheckPayload>({
      query: (payload) => ({
        url: "/palate-sell/plate-check-message",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const { usePl8CheckMutation } = pl8checkApi;
