"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useTranslation } from "@/hooks/useTranslation";
import {
  useResendOtpMutation,
  useVerifyOtpMutation,
} from "@/redux/api/auth/authApi";
import { setTokens } from "@/redux/features/user/authSlice";
import { setPhone } from "@/redux/features/verifyAuth/verifyAuth";
import { useAppDispatch, useAppSelector } from "@/redux/hook";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

// schema
const otpSchema = z.object({
  otp: z.string().length(6, "Enter the 6-digit code"),
  agree: z.boolean().refine((v) => v === true, {
    message: "You must agree before submitting",
  }),
});

type OtpType = z.infer<typeof otpSchema>;

export default function OtpVerify() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { t } = useTranslation();

  const expireAt = useAppSelector((state) => state.verifyAuth.expireAt);
  const phone = useAppSelector((state) => state.verifyAuth.phoneVerifyOtp);

  //   RTQ endpoints
  const [verifyOtp, { isLoading: isVerifying }] = useVerifyOtpMutation();
  const [resendOtp, { isLoading: isResending }] = useResendOtpMutation();

  // form
  const {
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<OtpType>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
      agree: false,
    },
  });

  const otpValue = watch("otp");

  //  timer
  const [remaining, setRemaining] = useState(0);

  // input refs (6 boxes)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // otp input handler
  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;

    const otpArray = otpValue.split("");

    otpArray[index] = value;
    const newOtp = otpArray.join("");

    setValue("otp", newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otpValue[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    const arr = pasted.split("");
    const final = [...arr, ...Array(6 - arr.length).fill("")].join("");

    setValue("otp", final);

    const next = Math.min(pasted.length, 5);
    inputRefs.current[next]?.focus();
  };

  // submit handler
  const onSubmit = async (data: OtpType) => {
    // console.log("OTP SUBMIT:", data);

    try {
      const payload = {
        phone: phone ?? "",
        otp: Number(data.otp),
      };
      //   console.log(payload);
      const result = await verifyOtp(payload).unwrap();
      //   console.log(result);
      if (result?.success && result?.data) {
        toast.success(t("system", "action_success"));
        dispatch(setPhone({ phone: "", countdown: 0 }));
        dispatch(setTokens({ accessToken: result?.data }));
        router.replace("/");
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      const errMessage =
        error?.data?.message ||
        error?.error ||
        t("system", "action_failed");
      toast.error(errMessage);
    }
  };

  // resend handler - DONE
  const handleResend = async () => {
    if (remaining > 0) return;

    try {
      const result = await resendOtp({ phone: phone ?? "" }).unwrap();
      //   console.log(result);

      if (result?.success) {
        toast.success(
          (result?.message && `${result.message}!`) ||
            t("system", "action_success")
        );
        dispatch(setPhone({ phone: phone ?? "", countdown: 300 }));

        // reset otp form
        reset({
          otp: "",
          agree: false,
        });

        // router.replace("/auth/verify-phone");
        dispatch(setPhone({ phone: phone ?? "", countdown: 300 })); // 5 minutes
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      const errMessage =
        error?.data?.message ||
        error?.error ||
        t("system", "action_failed");
      toast.error(errMessage);
    }
  };

  useEffect(() => {
    if (!expireAt) return;

    const update = () => {
      const diff = Math.floor((expireAt - Date.now()) / 1000);
      setRemaining(diff > 0 ? diff : 0);
    };

    update(); // run immediately
    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, [expireAt]);

  // auto-focus first field
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  return (
    <div className="flex items-center justify-center px-4 mb-10">
      <div className="bg-card border border-border shadow-xl rounded-2xl max-w-lg w-full p-8">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Link href="/" title="Homepage" className="flex justify-center mb-6">
            <Image
              src="/main_logo.png"
              alt="UAEPL8 Logo"
              width={110}
              height={110}
              className="object-contain"
            />
          </Link>
        </div>

        <h2 className="text-center text-xl font-semibold">
          {t("auth", "otp_title")}
        </h2>
        <p className="text-center text-muted-foreground mt-2 whitespace-pre-line">
          {t("auth", "otp_subtitle")}
        </p>

        {/* Timer */}
        <p className="text-center text-gold font-semibold mt-2">
          {String(Math.floor(remaining / 60)).padStart(2, "0")}:
          {String(remaining % 60).padStart(2, "0")}
        </p>

        {/* OTP INPUTS */}
        {/* OTP INPUTS */}
        <div className="flex flex-wrap justify-center gap-2 mt-6"  dir="ltr">
          {Array.from({ length: 6 }).map((_, i) => (
            <input
              key={i}
              ref={(el) => {
                inputRefs.current[i] = el;
              }}
               dir="ltr"
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={otpValue[i] || ""}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={handlePaste}
              className="
        w-10 h-12 
        xs:w-12 xs:h-12 
        sm:w-14 sm:h-14 
        text-center text-lg font-medium 
        border rounded-lg
        bg-input text-foreground 
        focus:ring-2 focus:ring-primary focus:outline-none
        flex-1 max-w-[48px] sm:max-w-[56px]
      "
      
            />
          ))}
        </div>

        {/* Error */}
        {errors.otp && (
          <p className="text-red-500 text-sm text-center mt-2">
            {errors.otp.message}
          </p>
        )}

        {/* Agree */}
        <div className="flex items-center gap-2 mt-6">
          <Checkbox
            checked={watch("agree")}
            onCheckedChange={(v) => setValue("agree", Boolean(v))}
            className="border border-border rounded data-[state=checked]:border-primary hover:cursor-pointer"
          />
          <p className="text-sm text-muted-foreground">
            {t("auth", "otp_consent_text")} {" "}
            <Link href={"/terms-of-service"}>
              <span className="text-primary underline cursor-pointer">
                {t("auth", "otp_terms")}
              </span>
            </Link>{" "}
            {t("auth", "otp_consent_text").trim().endsWith("the") ? "and" : "و"}{" "}
            <Link href={"/privacy-policy"}>
              <span className="text-primary underline cursor-pointer">
                {t("auth", "otp_privacy")}
              </span>
            </Link>
            .
          </p>
        </div>

        {errors.agree && (
          <p className="text-red-500 text-xs mt-1">{errors.agree.message}</p>
        )}

        {/* Submit Button */}
        <Button
          onClick={handleSubmit(onSubmit)}
          disabled={otpValue.length !== 6 || !watch("agree")}
          className="w-full bg-gold hover:bg-gold/90 text-black font-semibold mt-6 hover:cursor-pointer"
        >
          {isVerifying
            ? t("auth", "otp_submit_verifying")
            : t("auth", "otp_submit_idle")}
        </Button>

        {/* Resend */}
        <div className="text-center mt-4 text-sm">
          {t("auth", "otp_resend_prefix")}
          <button
            onClick={handleResend}
            disabled={remaining > 0 || isResending || !phone || isVerifying}
            className={`font-semibold ml-1 ${
              remaining > 0
                ? "text-muted-foreground cursor-not-allowed opacity-60"
                : "text-gold hover:underline hover:cursor-pointer"
            }`}
> 
            {remaining > 0 || isResending
              ? t("auth", "otp_resend_countdown").replace("%s", String(remaining))
              : t("auth", "otp_resend_button")}
          </button>
        </div>
      </div>
    </div>
  );
}
