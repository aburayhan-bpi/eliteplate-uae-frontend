"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslation } from "@/hooks/useTranslation";
import { useSendOtpMutation } from "@/redux/api/auth/authApi";
import { setPhone } from "@/redux/features/verifyAuth/verifyAuth";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

const loginSchema = z.object({
  mobile: z
    .string()
    .min(1, "Mobile number is required")
    .regex(
      /^(?:\+971|0)?5[0-9]{8}$/,
      "Enter a valid UAE number (e.g. +971 5X xxx xxxx)"
    ),
});

type LoginFormType = z.infer<typeof loginSchema>;

const Login = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { t } = useTranslation();

  const [sendOtp, { isLoading: isOtpSending }] = useSendOtpMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      mobile: "",
    },
  });

  const onSubmit = async (data: LoginFormType) => {
    // console.log("LOGIN FORM DATA:", data);

    try {
      const result = await sendOtp({ phone: data?.mobile }).unwrap();
      //   console.log(result);

      if (result?.success) {
        toast.success(
          (result?.message && `${result.message}!`) ||
            t("system", "action_success")
        );
        dispatch(setPhone({ phone: data.mobile, countdown: 300 }));

        router.replace("/auth/verify-phone");
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      const errMessage =
        error?.data?.message || error?.error || t("system", "action_failed");
      toast.error(errMessage);
    }
  };

  return (
    <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0 py-16">
      <div className="max-w-md mx-auto bg-card border border-border rounded-xl p-8 shadow-xl">
        {/* Logo */}
        <Link href="/" title="Homepage" className="flex justify-center mb-6">
          <Image
            src="/main_logo.png"
            alt="UAEPL8 Logo"
            width={110}
            height={110}
            className="object-contain"
          />
        </Link>

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-semibold text-foreground">
            {t("auth", "login_title")}
          </h2>
          <p className="text-muted-foreground mt-1">
            {t("auth", "login_subtitle")}
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Mobile Number */}
          <div className="flex flex-col gap-2" >
            <Label htmlFor="mobile" className="text-sm">
              {t("auth", "login_mobile_label")}
            </Label>

            <Input
              id="mobile"
              placeholder={t("auth", "login_mobile_placeholder")}
              {...register("mobile")}
              className={`bg-input text-foreground placeholder:text-muted-foreground ${
                errors.mobile ? "border-destructive" : "border-border"
              }`}
              dir="ltr"
            />

            {errors.mobile && (
              <p className="text-destructive text-xs">
                {errors.mobile.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isOtpSending || isSubmitting}
            className="w-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting || isOtpSending
              ? t("auth", "login_submit_sending")
              : t("auth", "login_submit_idle")}
          </Button>
        </form>

        {/* Register Link */}
        {/* <p className="text-center text-muted-foreground mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-gold hover:underline">
            Register
          </Link>
        </p> */}
      </div>
    </div>
  );
};

export default Login;
