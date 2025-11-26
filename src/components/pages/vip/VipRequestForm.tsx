"use client";

import AnimateMessage from "@/components/shared/AnimateMessage";
import { CustomDropdown } from "@/components/shared/CustomDropdown";
import Heading from "@/components/shared/Heading";
import { emirates } from "@/lib/constants";
import { useVipRequestMutation } from "@/redux/api/vip/vipApi";
import { IVIPRequestFormPayload } from "@/types/global";
import { Icons } from "@/utils/icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";

// emirates

// validation schema
const schema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  desiredPlate: z.string().min(1, "Desired plate number is required"),
  budget: z.string().min(1, "Budget is required"),
  emirate: z.string().min(1, "Please select an emirate"),
  mobile: z
    .string()
    .min(1, "Mobile number is required")
    .regex(
      /^(?:\+971\s?|0)?5\d{1}\s?\d{3}\s?\d{4}$/,
      "Invalid UAE mobile number (e.g. +971 5X xxx xxxx)"
    ),
  notes: z.string().optional(),
});

type FormType = z.infer<typeof schema>;

const VipRequestForm = () => {
  const [vipRequest, { isLoading: isVipRequestLoading }] =
    useVipRequestMutation();

  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormType>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      desiredPlate: "",
      budget: "",
      emirate: "",
      mobile: "",
      notes: "",
    },
  });

  const onSubmit: SubmitHandler<FormType> = async (data) => {
    setMessage(null);

    try {
      // payload data
      const payload = {
        fullName: data.fullName,
        plateNumber: data.desiredPlate,
        budget: Number(data.budget),
        emirate: data.emirate,
        mobileNumber: data.mobile,
        additionalNotes: data.notes,
      };

      const result = await vipRequest(
        payload as IVIPRequestFormPayload
      ).unwrap();

      if (result?.success) {
        setMessage({
          type: "success",
          text: result.message + "!" || "VIP request submitted successfully!",
        });
        reset();
      } else {
        setMessage({
          type: "error",
          text: result.message || "Failed to submit VIP request.",
        });
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      const errMessage =
        error?.data?.message ||
        error?.error ||
        "Something went wrong. Please try again.";

      setMessage({
        type: "error",
        text: errMessage,
      });
    }

    setTimeout(() => setMessage(null), 4000);
  };

  return (
    <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0 py-16">
      {/* Title */}
      <Heading
        title="VIP Request Form"
        subtitle="Complete this form and our VIP team will contact you within 24 hours."
        titleClassName="text-foreground text-center"
        subtitleClassName="text-gold text-center"
      />

      {/* Form wrapper */}
      <div className="bg-card border border-border rounded-2xl p-6 sm:p-10 max-w-3xl mx-auto shadow-xl mt-10">
        <AnimateMessage message={message?.text} type={message?.type} />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Full Name */}
          <div className="flex flex-col space-y-1">
            <label className="text-sm text-muted-foreground">Full Name</label>
            <input
              {...register("fullName")}
              placeholder="Your full name"
              className={`w-full bg-input border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground 
              ${errors.fullName ? "border-destructive" : "border-border"}`}
            />
            {errors.fullName && (
              <p className="text-destructive text-xs">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Desired Plate Number */}
          <div className="flex flex-col space-y-1">
            <label className="text-sm text-muted-foreground">
              Desired Plate Number
            </label>
            <input
              {...register("desiredPlate")}
              placeholder="e.g. D 1, AA999, 13 555"
              className={`w-full bg-input border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground 
              ${errors.desiredPlate ? "border-destructive" : "border-border"}`}
            />
            {errors.desiredPlate && (
              <p className="text-destructive text-xs">
                {errors.desiredPlate.message}
              </p>
            )}
          </div>

          {/* Budget */}
          <div className="flex flex-col space-y-1">
            <label className="text-sm text-muted-foreground">
              Your Budget (AED)
            </label>
            <input
              {...register("budget")}
              placeholder="e.g. 500000"
              className={`w-full bg-input border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground 
              ${errors.budget ? "border-destructive" : "border-border"}`}
            />
            {errors.budget && (
              <p className="text-destructive text-xs">
                {errors.budget.message}
              </p>
            )}
          </div>

          {/* Emirate */}
          <div className="flex flex-col space-y-1">
            <label className="text-sm text-muted-foreground">
              Preferred Emirate
            </label>
            <Controller
              name="emirate"
              control={control}
              render={({ field }) => (
                <CustomDropdown
                  options={emirates}
                  placeholder="Any Emirate"
                  value={field.value}
                  onChange={(value) => field.onChange(value)}
                  className="w-full"
                  triggerClassName="
                    bg-secondary border-border text-secondary-foreground
                    rounded-lg h-12 hover:bg-accent transition
                  "
                  dropdownClassName="bg-card border-border"
                  optionClassName="hover:bg-muted text-card-foreground text-sm"
                />
              )}
            />
            {errors.emirate && (
              <p className="text-destructive text-xs">
                {errors.emirate.message}
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div className="flex flex-col space-y-1">
            <label className="text-sm text-muted-foreground">
              Mobile Number (Whatsapp)
            </label>
            <input
              {...register("mobile")}
              placeholder="+971 5X xxx xxxx"
              className={`w-full bg-input border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground 
              ${errors.mobile ? "border-destructive" : "border-border"}`}
            />
            {errors.mobile && (
              <p className="text-destructive text-xs">
                {errors.mobile.message}
              </p>
            )}
          </div>

          {/* Additional Notes */}
          <div className="flex flex-col space-y-1">
            <label className="text-sm text-muted-foreground">
              Additional Notes
            </label>
            <textarea
              {...register("notes")}
              rows={4}
              placeholder="Any specific requirements?"
              className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isVipRequestLoading}
            className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold hover:bg-primary/90 transition flex items-center justify-center gap-2 hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Icons.BsSend className="w-5 h-5" />
            {isVipRequestLoading ? "Submitting..." : "Submit VIP Request"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VipRequestForm;
