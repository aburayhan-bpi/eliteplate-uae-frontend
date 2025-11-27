import { ISellYourPlateRequest, ISellYourPlateResponse } from "@/types/global";
import baseApi from "../baseApi";

const sellApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    sellYourPlate: builder.mutation<
      ISellYourPlateResponse,
      ISellYourPlateRequest
    >({
      query: (payload) => ({
        url: "/palate",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["Plates", "ActivePlates", "ExpirePlates"],
    }),
  }),
});

export const { useSellYourPlateMutation } = sellApi;
