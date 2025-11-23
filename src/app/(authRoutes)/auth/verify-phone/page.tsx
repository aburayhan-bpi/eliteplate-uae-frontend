"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import Image from "next/image";
import Link from "next/link";

// schema
const otpSchema = z.object({
  otp: z.string().length(6, "Enter the 6-digit code"),
  agree: z.boolean().refine((v) => v === true, {
    message: "You must agree before submitting",
  }),
});

type OtpType = z.infer<typeof otpSchema>;

export default function OtpVerify() {
  // form
  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<OtpType>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
      agree: false,
    },
  });

  const otpValue = watch("otp");

  // resend timer
  const [countdown, setCountdown] = useState(90);
  const [resending, setResending] = useState(false);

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
  const onSubmit = (data: OtpType) => {
    console.log("OTP SUBMIT:", data);
  };

  // resend handler
  const handleResend = () => {
    if (countdown > 0) return;

    setResending(true);
    setTimeout(() => {
      setResending(false);
      setCountdown(90);
      console.log("OTP resent");
    }, 800);
  };

  // countdown effect
  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  // auto-focus first field
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  return (
    <div className="flex items-center justify-center px-4 mb-10">
      <div className="bg-card border border-border shadow-xl rounded-2xl max-w-lg w-full p-8">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Link href="/" className="flex justify-center mb-6">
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
          Enter 6-Digit code sent <br /> to your phone
        </h2>
        <p className="text-center text-muted-foreground mt-2">
          Enter the 6-digit verification code sent to your Phone number.
          <br />
          This code will expire in
        </p>

        {/* Timer */}
        <p className="text-center text-gold font-semibold mt-2">
          {String(Math.floor(countdown / 60)).padStart(2, "0")}:
          {String(countdown % 60).padStart(2, "0")}
        </p>

        {/* OTP INPUTS */}
        {/* OTP INPUTS */}
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <input
              key={i}
              ref={(el) => {
                inputRefs.current[i] = el;
              }}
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
            className="border border-border rounded-sm data-[state=checked]:border-primary hover:cursor-pointer"
          />
          <p className="text-sm text-muted-foreground">
            I agree to the{" "}
            <Link href={"/terms-of-service"}>
              <span className="text-primary underline cursor-pointer">
                Terms of Service
              </span>
            </Link>{" "}
            and{" "}
            <Link href={"/privacy-policy"}>
              <span className="text-primary underline cursor-pointer">
                Privacy Policy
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
          Submit
        </Button>

        {/* Resend */}
        <div className="text-center mt-4 text-sm">
          Didn&apos;t receive the code?
          <button
            onClick={handleResend}
            disabled={countdown > 0 || resending}
            className={`font-semibold ${
              countdown > 0
                ? "text-muted-foreground cursor-not-allowed"
                : "text-gold hover:underline hover:cursor-pointer"
            }`}
          >
            {resending
              ? "Sending..."
              : countdown > 0
              ? `Resend (${countdown}s)`
              : "Resend"}
          </button>
        </div>
      </div>
    </div>
  );
}
