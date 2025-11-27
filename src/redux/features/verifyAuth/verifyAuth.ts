import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const getPersistedPhone = () => {
  if (typeof window !== "undefined") {
    return sessionStorage.getItem("phoneVerifyOtp");
  }
  return null;
};

const getPersistedExpireTime = () => {
  if (typeof window !== "undefined") {
    const stored = sessionStorage.getItem("otpExpireAt");
    return stored ? Number(stored) : null;
  }
  return null;
};

export interface VerifyOtpState {
  phoneVerifyOtp: string | null;
  expireAt: number | null; // timestamp in ms
}

const initialState: VerifyOtpState = {
  phoneVerifyOtp: getPersistedPhone(),
  expireAt: getPersistedExpireTime(),
};

const verifyAuthSlice = createSlice({
  name: "phoneVerifyOtpSlice",
  initialState,
  reducers: {
    setPhone: (
      state,
      action: PayloadAction<{ phone: string; countdown: number }>
    ) => {
      if (action.payload.countdown === 0) {
        // reset everythign
        state.phoneVerifyOtp = null;
        state.expireAt = null;
        sessionStorage.removeItem("phoneVerifyOtp");
        sessionStorage.removeItem("otpExpireAt");
        return;
      }

      const expireAt = Date.now() + action.payload.countdown * 1000;

      state.phoneVerifyOtp = action.payload.phone;
      state.expireAt = expireAt;

      sessionStorage.setItem("phoneVerifyOtp", action.payload.phone);
      sessionStorage.setItem("otpExpireAt", String(expireAt));
    },

    clearPhone: (state) => {
      state.phoneVerifyOtp = null;
      state.expireAt = null;

      sessionStorage.removeItem("phoneVerifyOtp");
      sessionStorage.removeItem("otpExpireAt");
    },
  },
});

export const { setPhone, clearPhone } = verifyAuthSlice.actions;

export const selectPhone = (state: { verifyAuth: VerifyOtpState }) =>
  state.verifyAuth.phoneVerifyOtp;

export const selectExpireAt = (state: { verifyAuth: VerifyOtpState }) =>
  state.verifyAuth.expireAt;

export default verifyAuthSlice.reducer;
