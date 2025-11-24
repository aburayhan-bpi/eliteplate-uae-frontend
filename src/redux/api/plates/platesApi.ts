import { IPlatePayload, IPlateResponse } from "@/types/global";
import baseApi from "../baseApi";

const platesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllPlates: builder.query<IPlateResponse, IPlatePayload>({
      query: (params) => {
        const clean = Object.fromEntries(
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          Object.entries(params).filter(([_, v]) => v)
        );

        return {
          url: "/palate", // correct as per your backend
          method: "GET",
          params: clean,
        };
      },
    }),
  }),
});

export const { useGetAllPlatesQuery } = platesApi;
