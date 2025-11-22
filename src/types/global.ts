export interface IBaseResponse<T = void> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
}

export enum UserRole {
  STAFF = "STAFF",
  CUSTOMER = "CUSTOMER",
}

export interface ChildrenProps {
  children: React.ReactNode;
}

// How It Works Card Props === HOMEPAGE

export interface HowItWorksCardProps {
  serial: number;
  title: string;
  subtitle: string;
  titleColor?: string;
  sectionBg?: string;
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

// -----------------------------
// 🔹 Address Type
// -----------------------------
export interface IAddress {
  id: string;
  city: string;
  country: string;
  postcode: string;
  state: string;
  latitude: number | null;
  longitude: number | null;
  createdAt: string;
  updatedAt: string;
  userId: string;
  patientId: string | null;
}

// -----------------------------
// 🔹 Stuff (for STAFF role)
// -----------------------------
export interface IStuff {
  id: string;
  availabilityHours: string;
  bio: string;
  createdAt: string;
  updatedAt: string;
  dayOfWeek: string[];
  endTime: string | null;
  startTime: string | null;
  experienceYears: number | null;
  expertise: string[];
  serviceAvailability: "IMMEDIATE" | "SCHEDULED" | string;
  serviceCategory: string;
  stuffStatus: "ACTIVE" | "INACTIVE" | string;
  shiftType: string[];
  totalWorkTime: number | null;
  certifications: string[];
  languages: string[];
  travelDistance: string;
  userId: string;
}

// -----------------------------
// 🔹 Customer (for CUSTOMER role)
// -----------------------------
export interface ICustomer {
  id: string;
  bio: string;
  createdAt: string;
  updatedAt: string;
  haveFunding: boolean;
  isAdult: boolean;
  supportFor: "SELF" | "FAMILY_MEMBER" | string;
  userId: string;
  portalAccess: boolean;
  lastLogin: string | null;
}

// -----------------------------
// 🔹 Base User (common fields)
// -----------------------------
export interface IBaseUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  profileImage: string;
  phoneNumber: string;
  gender: "MALE" | "FEMALE" | "OTHER" | string;
  status: "ACTIVE" | "INACTIVE" | "BANNED" | string;
  address: IAddress[];
}

// -----------------------------
// 🔹 Full User Profile (union type)
// -----------------------------
export type IUserProfile =
  | (IBaseUser & {
      role: "STAFF";
      stuff: IStuff;
      customer: null;
    })
  | (IBaseUser & {
      role: "CUSTOMER";
      stuff: null;
      customer: ICustomer;
    })
  | (IBaseUser & {
      role: "ADMIN" | string;
      stuff: null;
      customer: null;
    });

// -----------------------------
// 🔹 Get Profile Response
// -----------------------------
export type IGetProfileResponse = IBaseResponse<IUserProfile>;
