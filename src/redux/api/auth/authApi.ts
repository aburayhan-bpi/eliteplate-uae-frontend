import {
  ISendOTPPayload,
  ISendOTPResponse,
  IVerifyOTPPayload,
  IVerifyOTPResponse,
} from "@/types/global";
import baseApi from "../baseApi";

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // login: builder.mutation<ILoginResponse, ILoginPayload>({
    //   query: (credentials) => ({
    //     url: "/auth/login",
    //     method: "POST",
    //     body: credentials,
    //   }),
    // }),

    resendOtp: builder.mutation<ISendOTPResponse, ISendOTPPayload>({
      query: (body) => ({
        url: "/otp/send",
        method: "POST",
        body,
      }),
    }),

    sendOtp: builder.mutation<ISendOTPResponse, ISendOTPPayload>({
      query: (body) => {
        return {
          url: "/otp/send",
          method: "POST",
          body,
        };
      },
    }),

    verifyOtp: builder.mutation<IVerifyOTPResponse, IVerifyOTPPayload>({
      query: (body) => ({
        url: "/otp/verify",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  //   useLoginMutation,

  useResendOtpMutation,
  useSendOtpMutation,
  useVerifyOtpMutation,
} = authApi;
