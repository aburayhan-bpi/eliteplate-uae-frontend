export interface IBaseResponse<T = void> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
}

export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
}

export interface ChildrenProps {
  children: React.ReactNode;
}

// Icon section type
export interface iconArrType {
  id: number;
  icon: string;
  title: string;
}

// auth flow types

// Login Types
export interface ILoginPayload {
  email: string;
  password: string;
}

export type ILoginResponse = IBaseResponse<{ accessToken: string }>;

// ===================
// Password Change Types

// Forgot types
export interface IForgotPasswordPayload {
  email: string;
}
export type IForgotPasswordResponse = IBaseResponse;

// Resend OTP
export interface IResendOTPReqBody {
  email: string;
}
// export interface IResendOTPBaseResponse {
//   success: boolean;
//   statusCode: number;
//   message: string;
// }
export type IResendOTPBaseResponse = IBaseResponse;

// Reset Password
// export interface IResetPasswordPayload {
//   newPassword: string;
//   confirmPassword: string;
// }
export interface IResetPasswordPayload {
  newPassword: string;
  confirmPassword: string;
  token: string;
}

export type IResetPasswordResponse = IBaseResponse;

// Verify OTP type
export interface IVerifyOTPPayload {
  email: string;
  otp: string;
}

export type IVerifyOTPResponse = IBaseResponse<{ accessToken: string }>;

// =================== Plate Types

export type SortBy = "priceLowToHigh" | "priceHighToLow" | "";

export interface IFilter {
  location: string;
  digits: string;
  plateCode?: string;
  plateNumber: string;
  minPrice: string;
  sortBy: SortBy;
}

export interface IPlate {
  id: string;
  userId: string;
  location: string;
  plateNumber: string;
  plateCode: string;
  price: number;
  mobileNumber: string;
  isVIP: boolean;
  isExpire: boolean;
  expireAt: string;
  notifyAdmin: string | null;
  createdAt: string;
  updatedAt: string;
}
export type IPlatePayload = IFilter;
export type IPlateResponse = IBaseResponse<IPlate[]>;

// {
//     "selectedEmirate": "Sharjah",
//     "digit": "3",
//     "plateCode": "4",
//     "priceRange": "8",
//     "sort": "priceLowToHigh"
// }

// PL8 Check Types

export interface IPL8CheckPayload {
  emirate: string;
  plateCode: string;
  plateNumber: string;
  mobileNumber: string;
}

export type IPL8CheckRequest = IPL8CheckPayload;
export type IPL8CheckResponse = IBaseResponse;

// Contact Us Types

export interface IContactUsPayload {
  fullName: string;
  mobileNumber: string;
  subject: string;
  message: string;
}

export type IContactUsRequest = IContactUsPayload;
export type IContactUsResponse = IBaseResponse;
