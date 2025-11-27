import { IContactUsRequest, IContactUsResponse } from "@/types/global";
import baseApi from "../baseApi";

const contactUsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    contactUs: builder.mutation<IContactUsResponse, IContactUsRequest>({
      query: (payload) => ({
        url: "/palate-sell/contact-us-message",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const { useContactUsMutation } = contactUsApi;
