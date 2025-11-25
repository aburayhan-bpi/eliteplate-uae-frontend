import { ISellUrgentRequest, ISellUrgentResponse } from "@/types/global";
import baseApi from "../baseApi";

const sellUrgentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    sellUrgent: builder.mutation<ISellUrgentResponse, ISellUrgentRequest>({
      query: (payload) => ({
        url: "/palate-sell/urgent-message",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const { useSellUrgentMutation } = sellUrgentApi;
