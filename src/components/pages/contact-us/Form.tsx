import AnimateMessage from "@/components/shared/AnimateMessage";
import { CustomDropdown } from "@/components/shared/CustomDropdown";
import { useTranslation } from "@/hooks/useTranslation";
import { useContactUsMutation } from "@/redux/api/contact-us/contactUsApi";
import { IContactUsPayload } from "@/types/global";
import { Icons } from "@/utils/icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";

// Subjects list
const subjects = [
  { value: "Buying a Plate", labelKey: "form_subject_buy" as const },
  { value: "Selling a Plate", labelKey: "form_subject_sell" as const },
  { value: "VIP Service", labelKey: "form_subject_vip" as const },
  { value: "Account Help", labelKey: "form_subject_account" as const },
  { value: "Other Inquiry", labelKey: "form_subject_other" as const },
];

// Validation schema
const schema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  mobile: z
    .string()
    .min(1, "Mobile number is required")
    .regex(
      /^(?:\+971\s?|0)?5\d{1}\s?\d{3}\s?\d{4}$/,
      "Enter a valid UAE number (e.g. +971 5X xxx xxxx)"
    ),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().optional(),
});

type FormType = z.infer<typeof schema>;
const Form = () => {
  const { t } = useTranslation();
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [contactUs, { isLoading: isContactUsLoading }] = useContactUsMutation();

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
      mobile: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit: SubmitHandler<FormType> = async (data) => {
    try {
      // payload data
      const payload = {
        fullName: data.fullName,
        mobileNumber: data.mobile,
        subject: data.subject,
        message: data.message,
      };

      const result = await contactUs(payload as IContactUsPayload).unwrap();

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
        error?.data?.message || error?.error || t("system", "action_failed");

      setMessage({
        type: "error",
        text: errMessage,
      });
    }

    setTimeout(() => {
      setMessage(null);
    }, 4000);
  };

  return (
    <div>
      <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0 py-14">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-semibold text-foreground mb-1">
            {t("contact", "form_title")}
          </h2>
          <p className="text-gold mb-8">{t("contact", "form_subtitle")}</p>

          <div className="bg-card border border-border rounded-2xl p-6 sm:p-10 shadow-xl">
            <AnimateMessage type={message?.type} message={message?.text} />

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Full Name */}
              <div className="flex flex-col space-y-1">
                <label className="text-sm text-muted-foreground">
                  {t("contact", "form_full_name_label")}
                </label>
                <input
                  {...register("fullName")}
                  placeholder={t("contact", "form_full_name_placeholder")}
                  className={`w-full bg-input text-foreground placeholder:text-muted-foreground border rounded-lg px-4 py-3 
                    ${
                      errors.fullName ? "border-destructive" : "border-border"
                    }`}
                />
                {errors.fullName && (
                  <p className="text-destructive text-xs mt-1">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              {/* Mobile Number */}
              <div className="flex flex-col space-y-1">
                <label className="text-sm text-muted-foreground">
                  {t("contact", "form_mobile_label")}
                </label>

                <input
                  {...register("mobile")}
                  placeholder={t("contact", "form_mobile_placeholder")}
                  className={`w-full bg-input text-foreground placeholder:text-muted-foreground border rounded-lg px-4 py-3 
                    ${errors.mobile ? "border-destructive" : "border-border"}`}
                />

                {errors.mobile && (
                  <p className="text-destructive text-xs mt-1">
                    {errors.mobile.message}
                  </p>
                )}
              </div>

              {/* Subject Dropdown */}
              <div className="flex flex-col space-y-1">
                <label className="text-sm text-muted-foreground">
                  {t("contact", "form_subject_label")}
                </label>

                <Controller
                  name="subject"
                  control={control}
                  render={({ field }) => (
                    <CustomDropdown
                      options={subjects.map((s) => ({
                        value: s.value,
                        label: t("contact", s.labelKey),
                      }))}
                      placeholder={t("contact", "form_subject_placeholder")}
                      value={field.value}
                      onChange={(val) => field.onChange(val)}
                      className="w-full"
                      triggerClassName="
                        bg-secondary border-border text-secondary-foreground
                        rounded-lg h-12 hover:bg-accent transition
                      "
                      dropdownClassName="bg-card border-border rounded-lg"
                      optionClassName="hover:bg-muted border-border text-card-foreground text-sm py-3"
                    />
                  )}
                />

                {errors.subject && (
                  <p className="text-destructive text-xs mt-1">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col space-y-1">
                <label className="text-sm text-muted-foreground">
                  {t("contact", "form_message_label")}
                </label>
                <textarea
                  {...register("message")}
                  rows={5}
                  placeholder={t("contact", "form_message_placeholder")}
                  className="w-full bg-input text-foreground placeholder:text-muted-foreground border border-border rounded-lg px-4 py-3 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isContactUsLoading}
                className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold hover:bg-primary/90 transition flex items-center justify-center gap-2 hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Icons.BsSend className="w-5 h-5" />
                {isContactUsLoading
                  ? t("contact", "form_submit_loading")
                  : t("contact", "form_submit_idle")}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Form;
