import { IVIPRequestFormRequest, IVIPRequestResponse } from "@/types/global";
import baseApi from "../baseApi";

const vipApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    vipRequest: builder.mutation<IVIPRequestResponse, IVIPRequestFormRequest>({
      query: (payload) => ({
        url: "/palate-sell/vip-plate-message",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const { useVipRequestMutation } = vipApi;
