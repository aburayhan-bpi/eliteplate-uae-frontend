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
          url: "/palate",
          method: "GET",
          params: clean,
        };
      },
      providesTags: ["Plates"],
    }),

    // get active plates by user id
    getActivePlatesByUserId: builder.query<IPlateResponse, string>({
      query: (userId: string) => `/palate/active/${userId}`,
      providesTags: ["ActivePlates"],
    }),
    // get expire plates by user id
    getExpirePlatesByUserId: builder.query({
      query: (userId: string) => `/palate/expire/${userId}`,
      providesTags: ["ExpirePlates"],
    }),
  }),
});

export const {
  useGetAllPlatesQuery,
  useGetActivePlatesByUserIdQuery,
  useGetExpirePlatesByUserIdQuery,
} = platesApi;
