"use client";

import AnimateMessage from "@/components/shared/AnimateMessage";
import { CustomDropdown } from "@/components/shared/CustomDropdown";
import { Checkbox } from "@/components/ui/checkbox";
import { useTranslation } from "@/hooks/useTranslation";
import { emirates } from "@/lib/constants";
import { useSellYourPlateMutation } from "@/redux/api/number-plate/sellApi";
import {
  useGetSinglePlateByPlateIdQuery,
  useUpdateSinglePlateByPlateIdMutation,
} from "@/redux/api/plates/platesApi";
import { useAppSelector } from "@/redux/hook";
import { IPlate, ISellYourPlatePayload, NotifyAdmin } from "@/types/global";
import { decodeJWT } from "@/utils/decodeJWT";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import EditStateFormSkeleton from "./EditStateFormSkeleton";

// Emirate list

// Validation schema
const schema = z
  .object({
    emirate: z.string().min(1, "Please select an emirate"),
    // plateNumber: z.string().min(1, "Plate number is required"),
    plateNumber: z
      .string()
      .min(1, "Number is required")
      .max(5, "Max 5 digits")
      .regex(/^\d+$/, "Must be a number"),
    plateCode: z.string().min(1, "Plate code is required"),
    price: z.string().min(1, "Asking price is required"),
    mobile: z
      .string()
      .min(1, "Mobile number is required")
      .regex(
        /^(?:\+971\s?|0)?5\d{1}\s?\d{3}\s?\d{4}$/,
        "Enter a valid UAE number (e.g. +971 5X xxx xxxx)"
      ),

    contactMethod: z
      .enum(["sms", "whatsapp", "both"])
      .optional()
      .refine((val) => val !== undefined, {
        message: "Select preferred contact method",
      }),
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

const AddUpdatePlate = ({
  mode = "create",
  plateId,
}: {
  mode?: "create" | "edit";
  plateId?: string;
}) => {
  const { t } = useTranslation();
  const token = useAppSelector((state) => state.auth.accessToken);

  const user = decodeJWT(token as string);
  const userId = user?.id;

  // get single plate by plateID
  const { data: singlePlate, isLoading: isSinglePlateLoading } =
    useGetSinglePlateByPlateIdQuery(plateId || "", {
      skip: !token || !userId || mode !== "edit" || !plateId,
    });

  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  //   create plate
  const [sellYourPlate, { isLoading: isSellYourPlateSubmitting }] =
    useSellYourPlateMutation();

  const [
    updateSinglePlateByPlateId,
    { isLoading: isUpdateSinglePlateSubmitting },
  ] = useUpdateSinglePlateByPlateIdMutation();

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormType>({
    resolver: zodResolver(schema),
    defaultValues: {
      emirate: "",
      contactMethod: undefined,
    },
  });

  const onSubmit = async (data: FormType) => {
    setMessage(null);

    try {
      const payload = {
        location: data.emirate,
        plateNumber: data.plateNumber,
        plateCode: data.plateCode,
        price: Number(data.price),
        mobileNumber: data.mobile,
        notifyAdmin: data.contactMethod as NotifyAdmin,
      };

      if (mode === "edit" && plateId) {
        if (!token || !userId) {
          toast.error(t("system", "login_required"));
          return;
        }

        const result = await updateSinglePlateByPlateId({
          payload: payload,
          plateId,
        }).unwrap();
        // console.log(result);

        if (result?.success) {
          setMessage({
            type: "success",
            text:
              (result?.message && `${result.message}!`) ||
              t("system", "action_success"),
          });
        } else {
          setMessage({
            type: "error",
            text: result?.message || t("system", "action_failed"),
          });
        }

        return;
      }

      const result = await sellYourPlate(
        payload as ISellYourPlatePayload
      ).unwrap();

      if (result?.success) {
        setMessage({
          type: "success",
          text:
            (result?.message && `${result.message}!`) ||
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

      setMessage({
        type: "error",
        text: errMessage,
      });
    }

    // setTimeout(() => setMessage(null), 4000);
  };

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage(null);
    }, 4000);

    return () => clearTimeout(timer);
  }, [message]);

  // selected contact method
  const selected = watch("contactMethod");

  //   set value to fields for edit mode
  useEffect(() => {
    if (mode === "edit" && singlePlate?.data) {
      const p = singlePlate?.data as IPlate;

      //   set value to fields if exist
      setValue("emirate", p.location || "");
      setValue("plateNumber", p.plateNumber || "");
      setValue("plateCode", p.plateCode || "");
      setValue("price", p.price.toString() || "");
      setValue("mobile", p.mobileNumber || "");
      //   setValue("contactMethod", p.notifyAdmin ? "both" : "phone");
      let method: "sms" | "whatsapp" | "both" | undefined;

      switch (p.notifyAdmin) {
        case "whatsapp":
          method = "whatsapp";
          break;
        case "sms":
          method = "sms";
          break;
        case "both":
          method = "both";
          break;
        default:
          method = undefined;
      }

      setValue("contactMethod", method);
    }
  }, [mode, singlePlate, setValue]);

  //   show skeleton while edit form loading
  if (mode === "edit" && isSinglePlateLoading) {
    return <EditStateFormSkeleton />;
  }

  return (
    <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0 py-14">
      {/* Title */}
      <h2 className="text-3xl font-semibold text-center text-foreground">
        {mode === "create"
          ? t("sell", "form_title_create")
          : mode === "edit"
          ? t("sell", "form_title_edit")
          : ""}
      </h2>
      <p className="text-gold text-center mt-1 mb-10">
        {mode === "create"
          ? t("sell", "form_subtitle_create")
          : mode === "edit"
          ? t("sell", "form_subtitle_edit")
          : ""}
      </p>

      {/* Form Wrapper */}
      <div className="bg-card border border-border rounded-2xl p-6 sm:p-10 shadow-xl max-w-3xl mx-auto">
        <AnimateMessage message={message?.text} type={message?.type}  />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-7">
          {/* Emirate */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-muted-foreground">
              {t("sell", "emirate_label")}
            </label>

            <Controller
              name="emirate"
              control={control}
              render={({ field }) => (
                <CustomDropdown
                  options={emirates}
                  placeholder={t("sell", "emirate_placeholder")}
                  value={field.value}
                  onChange={field.onChange}
                  triggerClassName="
                    bg-secondary border-border text-secondary-foreground 
                    rounded-lg h-12 hover:bg-accent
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

          {/* Plate Number */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-muted-foreground">
              {t("sell", "plate_number_label")}
            </label>
            <input
              {...register("plateNumber")}
              placeholder={t("sell", "plate_number_placeholder")}
              className={`w-full bg-input border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground ${
                errors.plateNumber ? "border-destructive" : "border-border"
              }`}
            />
            {errors.plateNumber && (
              <p className="text-destructive text-xs">
                {errors.plateNumber.message}
              </p>
            )}
          </div>

          {/* Plate Code */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-muted-foreground">
              {t("sell", "plate_code_label")}
            </label>
            <input
              {...register("plateCode")}
              placeholder={t("sell", "plate_code_placeholder")}
              className={`w-full bg-input border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground ${
                errors.plateCode ? "border-destructive" : "border-border"
              }`}
            />
            {errors.plateCode && (
              <p className="text-destructive text-xs">
                {errors.plateCode.message}
              </p>
            )}
          </div>

          {/* Price */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-muted-foreground">
              {t("sell", "price_label")}
            </label>
            <input
              {...register("price")}
              placeholder={t("sell", "price_placeholder")}
              className={`w-full bg-input border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground ${
                errors.price ? "border-destructive" : "border-border"
              }`}
            />
            {errors.price && (
              <p className="text-destructive text-xs">{errors.price.message}</p>
            )}
          </div>

          {/* Mobile */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-muted-foreground">
              {t("sell", "mobile_label")}
            </label>
            <input
              {...register("mobile")}
              placeholder={t("sell", "mobile_placeholder")}
              className={`w-full bg-input border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground ${
                errors.mobile ? "border-destructive" : "border-border"
              }`}
            />
            {errors.mobile && (
              <p className="text-destructive text-xs">
                {errors.mobile.message}
              </p>
            )}
          </div>

          {/* Contact Method */}
          <div className="flex flex-col gap-2">
            <label className="text-sm text-muted-foreground">
              {t("sell", "contact_method_label")}
            </label>

            <div className="flex flex-wrap items-center gap-4 mt-1">
              {/* {(["phone", "whatsapp", "both"] as const).map((method) => (
                <label
                  key={method}
                  className="flex items-center gap-2 cursor-pointer text-foreground"
                >
                  <Checkbox
                    checked={selected === method}
                    onCheckedChange={() =>
                      setValue("contactMethod", method, {
                        shouldValidate: true,
                      })
                    }
                    className="border border-border rounded data-[state=checked]:border-primary"
                  />
                  <span className="capitalize">{method}</span>
                </label>
              ))} */}
              {(["phone", "whatsapp", "both"] as const).map((method) => {
                const valueToSet = method === "phone" ? "sms" : method;

                return (
                  <label
                    key={method}
                    className="flex items-center gap-2 cursor-pointer text-foreground"
                  >
                    <Checkbox
                      checked={selected === valueToSet}
                      onCheckedChange={() =>
                        setValue("contactMethod", valueToSet, {
                          shouldValidate: true,
                        })
                      }
                      className="border border-border rounded data-[state=checked]:border-primary"
                    />
                    <span className="capitalize">
                      {method === "phone"
                        ? t("sell", "contact_phone")
                        : method === "whatsapp"
                        ? t("sell", "contact_whatsapp")
                        : t("sell", "contact_both")}
                    </span>
                  </label>
                );
              })}
            </div>

            {errors.contactMethod && (
              <p className="text-destructive text-xs mt-1">
                {errors.contactMethod.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={
              isSellYourPlateSubmitting || isUpdateSinglePlateSubmitting
            }
            className="w-full text-lg bg-primary text-primary-foreground py-2 rounded-sm font-semibold hover:bg-primary/90 transition hover:cursor-pointer"
          >
            {isUpdateSinglePlateSubmitting
              ? t("sell", "submit_updating")
              : isSellYourPlateSubmitting
              ? t("sell", "submit_listing")
              : mode === "edit"
              ? t("sell", "submit_update_plate")
              : t("sell", "submit_list_plate")}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddUpdatePlate;
