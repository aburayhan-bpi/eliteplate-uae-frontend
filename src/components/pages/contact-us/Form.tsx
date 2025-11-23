import { CustomDropdown } from "@/components/shared/CustomDropdown";
import { Icons } from "@/utils/icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";

// Subjects list
const subjects = [
  { value: "Buying a Plate", label: "Buying a Plate" },
  { value: "Selling a Plate", label: "Selling a Plate" },
  { value: "VIP Service", label: "VIP Service" },
  { value: "Account Help", label: "Account Help" },
  { value: "Other Inquiry", label: "Other Inquiry" },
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
  const [loading, setLoading] = useState(false);

  const {
    register,
    control,
    handleSubmit,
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

  const onSubmit: SubmitHandler<FormType> = (data) => {
    console.log("FORM SUBMITTED:", data);
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, 800);
  };
  return (
    <div>
      <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0 py-14">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-semibold text-foreground mb-1">
            Send Us a Message
          </h2>
          <p className="text-gold mb-8">We’ll respond within 24 hours</p>

          <div className="bg-card border border-border rounded-2xl p-6 sm:p-10 shadow-xl">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Full Name */}
              <div className="flex flex-col space-y-1">
                <label className="text-sm text-muted-foreground">
                  Full Name
                </label>
                <input
                  {...register("fullName")}
                  placeholder="Your full name"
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
                  Mobile Number (Whatsapp)
                </label>

                <input
                  {...register("mobile")}
                  placeholder="+971 5X xxx xxxx"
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
                <label className="text-sm text-muted-foreground">Subject</label>

                <Controller
                  name="subject"
                  control={control}
                  render={({ field }) => (
                    <CustomDropdown
                      options={subjects}
                      placeholder="Select a subject"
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
                  Message (Optional)
                </label>
                <textarea
                  {...register("message")}
                  rows={5}
                  placeholder="Write your message here..."
                  className="w-full bg-input text-foreground placeholder:text-muted-foreground border border-border rounded-lg px-4 py-3 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold hover:bg-primary/90 transition flex items-center justify-center gap-2 hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Icons.BsSend className="w-5 h-5" />
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Form;
