"use client";

import AnimateMessage from "@/components/shared/AnimateMessage";
import { CustomDropdown } from "@/components/shared/CustomDropdown";
import Heading from "@/components/shared/Heading";
import { emirates } from "@/lib/constants";
import { usePl8CheckMutation } from "@/redux/api/pl8check/pl8checkApi";
import { IPL8CheckPayload } from "@/types/global";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { useTranslation } from "@/hooks/useTranslation";

// ------------------ ZOD SCHEMA ------------------
const schema = z
  .object({
    emirate: z.string().min(1, "Please select an emirate"),
    plateCode: z.string().min(1, "Plate code is required"),
    // plateNumber: z.string().min(1, "Plate number is required"),
    plateNumber: z
      .string()
      .min(1, "Number is required")
      .max(5, "Max 5 digits")
      .regex(/^\d+$/, "Must be a number"),
    mobile: z
      .string()
      .min(1, "Mobile number is required")
      .regex(
        /^(?:\+971\s?|0)?5\d{1}\s?\d{3}\s?\d{4}$/,
        "Invalid UAE mobile number (e.g. +971 5X xxx xxxx)"
      ),
  })
  .superRefine((data, ctx) => {
    // Real-world validation logic based on Emirate
    if (data.emirate === "Dubai") {
      // Dubai codes are usually 1-2 letters (A-Z, AA-ZZ)
      if (!/^[A-Z]{1,2}$/i.test(data.plateCode)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Dubai codes must be 1-2 letters",
          path: ["plateCode"],
        });
      }
    } else if (data.emirate === "Abu Dhabi") {
      // Abu Dhabi codes are numeric categories
      if (!/^\d+$/.test(data.plateCode)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Abu Dhabi codes must be numeric",
          path: ["plateCode"],
        });
      }
    } else {
      // Other emirates typically use single letters or letters/numbers
      // Keeping it flexible but ensuring it's not too long
      if (data.plateCode.length > 6) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Code is too long",
          path: ["plateCode"],
        });
      }
    }
  });

type FormType = z.infer<typeof schema>;

const PL8Check = () => {
  const { t } = useTranslation();
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [pl8Check, { isLoading: isPl8Loading }] = usePl8CheckMutation();

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormType>({
    resolver: zodResolver(schema),
    defaultValues: {
      emirate: "",
      plateCode: "",
      plateNumber: "",
      mobile: "",
    },
  });

  const onSubmit: SubmitHandler<FormType> = async (data) => {
    try {
      // payload data
      const payload = {
        emirate: data.emirate,
        plateCode: data.plateCode,
        plateNumber: data.plateNumber,
        mobileNumber: data.mobile,
      };

      const result = await pl8Check(payload as IPL8CheckPayload).unwrap();

      if (result?.success) {
        setMessage({
          type: "success",
          text:
            (result?.message && `${result.message}`) ||
            t("system", "action_success"),
        });

        reset();
      } else {
        setMessage({
          type: "error",
          text: result?.message || t("system", "action_failed"),
        });
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      const errMessage =
        error?.data?.message ||
        error?.error ||
        t("system", "action_failed");

      //   toast.error(errMessage);

      setMessage({
        type: "error",
        text: errMessage,
      });
    } finally {
      setTimeout(() => {
        setMessage(null);
      }, 4000);
    }
  };

  return (
    <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0 mt-20">
      <Heading
        title={t("pl8check", "hero_title")}
        subtitle={t("pl8check", "hero_subtitle")}
        titleClassName="text-foreground text-center"
        subtitleClassName="text-muted-foreground text-center"
      />

      <div className="mt-10 bg-card bg-gray rounded-2xl p-6 sm:p-10 max-w-3xl mx-auto">
        <AnimateMessage type={message?.type} message={message?.text} />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Emirate */}
          <div className="flex flex-col space-y-1">
            <label className="text-sm text-muted-foreground">
              {t("pl8check", "emirate_label")}
            </label>

            <Controller
              name="emirate"
              control={control}
              render={({ field }) => (
                <CustomDropdown
                  options={emirates}
                  placeholder={t("pl8check", "emirate_placeholder")}
                  value={field.value}
                  onChange={(value) => field.onChange(value)}
                  className="w-full"
                  triggerClassName="
                    bg-secondary border-border text-secondary-foreground
                    rounded-lg h-12 hover:bg-accent transition
                  "
                  dropdownClassName="bg-card border-border"
                  optionClassName="hover:bg-muted border-border text-card-foreground"
                />
              )}
            />

            {errors.emirate && (
              <p className="text-destructive text-xs mt-1">
                {errors.emirate.message}
              </p>
            )}
          </div>

          {/* Plate Code + Plate Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Plate Code */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm text-muted-foreground">
                {t("pl8check", "plate_code_label")}
              </label>

              <input
                {...register("plateCode")}
                placeholder={t("pl8check", "plate_code_placeholder")}
                className={`w-full bg-input text-foreground placeholder:text-muted-foreground border rounded-lg px-4 py-3
                  ${errors.plateCode ? "border-destructive" : "border-border"}`}
              />

              {errors.plateCode && (
                <p className="text-destructive text-xs mt-1">
                  {errors.plateCode.message}
                </p>
              )}
            </div>

            {/* Plate Number */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm text-muted-foreground">
                {t("pl8check", "plate_number_label")}
              </label>

              <input
                {...register("plateNumber")}
                placeholder={t("pl8check", "plate_number_placeholder")}
                className={`w-full bg-input text-foreground placeholder:text-muted-foreground border rounded-lg px-4 py-3 
                  ${
                    errors.plateNumber ? "border-destructive" : "border-border"
                  }`}
              />

              {errors.plateNumber && (
                <p className="text-destructive text-xs mt-1">
                  {errors.plateNumber.message}
                </p>
              )}
            </div>
          </div>

          {/* Mobile */}
          <div className="flex flex-col space-y-1">
            <label className="text-sm text-muted-foreground">
              {t("pl8check", "mobile_label")}
            </label>

            <input
              {...register("mobile")}
              placeholder={t("pl8check", "mobile_placeholder")}
              className={`w-full bg-input text-foreground placeholder:text-muted-foreground border rounded-lg px-4 py-3 
                ${errors.mobile ? "border-destructive" : "border-border"}`}
            />

            {errors.mobile && (
              <p className="text-destructive text-xs mt-1">
                {errors.mobile.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isPl8Loading}
            className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold hover:bg-primary/90 transition hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPl8Loading
              ? t("pl8check", "submit_loading")
              : t("pl8check", "submit_idle")}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PL8Check;
