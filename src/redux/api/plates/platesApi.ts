import {
  IPlateDeleteRequest,
  IPlateDeleteResponse,
  IPlatePayload,
  IPlateResponse,
  ISellYourPlatePayload,
  ISellYourPlateResponse,
  ISinglePlateResponse,
} from "@/types/global";
import baseApi from "../baseApi";

const platesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // getAllPlates: builder.query<IPlateResponse, IPlatePayload>({
    //   query: (params) => {
    //     const clean = Object.fromEntries(
    //       // eslint-disable-next-line @typescript-eslint/no-unused-vars
    //       Object.entries(params).filter(([_, v]) => v)
    //     );

    //     return {
    //       url: "/palate",
    //       method: "GET",
    //       params: clean,
    //     };
    //   },
    //   providesTags: ["Plates"],
    // }),

    // get active plates by user id
    getAllPlates: builder.query<
      IPlateResponse,
      Partial<IPlatePayload> | undefined
    >({
      query: (params = {}) => {
        const clean = Object.fromEntries(
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          Object.entries(params).filter(([_, v]) => Boolean(v))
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
    getExpirePlatesByUserId: builder.query<IPlateResponse, string>({
      query: (userId: string) => `/palate/expired/${userId}`,
      providesTags: ["ExpirePlates"],
    }),

    // get single plate by plateID
    getSinglePlateByPlateId: builder.query<ISinglePlateResponse, string>({
      query: (plateId: string) => `/palate/${plateId}`,
      providesTags: ["Plates"],
    }),

    // update single plate by plate id
    updateSinglePlateByPlateId: builder.mutation<
      ISellYourPlateResponse,
      { payload: ISellYourPlatePayload; plateId: string }
    >({
      query: ({ payload, plateId }) => ({
        url: `/palate/${plateId}`,
        method: "PUT",
        body: payload,
      }),
      invalidatesTags: ["Plates", "ActivePlates", "ExpirePlates"],
    }),

    // delete plate by id
    deletePlateById: builder.mutation<
      IPlateDeleteResponse,
      IPlateDeleteRequest
    >({
      query: (plateId) => {
        // console.log("plate if from endpoint", plateId);
        return {
          url: `/palate/${plateId.plateId}`,
          method: "DELETE",
        };
      },
      invalidatesTags: ["Plates", "ActivePlates", "ExpirePlates"],
    }),

    // reactive plate by plateId
    reactivatePlate: builder.mutation<ISinglePlateResponse, string>({
      query: (plateId) => {
        return {
          url: `/palate/restore/${plateId}`,
          method: "PATCH",
        };
      },
      invalidatesTags: ["Plates", "ActivePlates", "ExpirePlates"],
    }),
  }),
});

export const {
  useGetAllPlatesQuery,
  useGetActivePlatesByUserIdQuery,
  useGetExpirePlatesByUserIdQuery,
  useGetSinglePlateByPlateIdQuery,
  useUpdateSinglePlateByPlateIdMutation,
  useDeletePlateByIdMutation,
  useReactivatePlateMutation,
} = platesApi;
