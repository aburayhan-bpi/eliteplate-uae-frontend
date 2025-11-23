"use client";

import { CustomDropdown } from "@/components/shared/CustomDropdown";
import { Checkbox } from "@/components/ui/checkbox";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

// Emirate list
const emirates = [
  { value: "Any Emirate", label: "Any Emirate" },
  { value: "Abu Dhabi", label: "Abu Dhabi" },
  { value: "Dubai", label: "Dubai" },
  { value: "Sharjah", label: "Sharjah" },
  { value: "Ajman", label: "Ajman" },
  { value: "Fujairah", label: "Fujairah" },
  { value: "Ras al Khaimah", label: "Ras al Khaimah" },
  { value: "Umm al Quwain", label: "Umm al Quwain" },
];

// Validation schema
const schema = z.object({
  emirate: z.string().min(1, "Please select an emirate"),
  plateNumber: z.string().min(1, "Plate number is required"),
  name: z.string().min(1, "Your name is required"),
  price: z.string().min(1, "Asking price is required"),
  mobile: z
    .string()
    .min(1, "Mobile number is required")
    .regex(
      /^(?:\+971\s?|0)?5\d{1}\s?\d{3}\s?\d{4}$/,
      "Enter a valid UAE number (e.g. +971 5X xxx xxxx)"
    ),

  contactMethod: z
    .enum(["phone", "whatsapp", "both"])
    .optional()
    .refine((val) => val !== undefined, {
      message: "Select preferred contact method",
    }),
});

type FormType = z.infer<typeof schema>;

const ListYourPlateForm = () => {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormType>({
    resolver: zodResolver(schema),
    defaultValues: {
      emirate: "Any Emirate",
      contactMethod: undefined,
    },
  });

  const onSubmit = (data: FormType) => {
    console.log("LIST PLATE DATA:", data);
    setLoading(true);
    setTimeout(() => setLoading(false), 900);
  };

  // selected contact method
  const selected = watch("contactMethod");

  return (
    <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0 py-14">
      {/* Title */}
      <h2 className="text-3xl font-semibold text-center text-foreground">
        List Your Plate
      </h2>
      <p className="text-gold text-center mt-1 mb-10">
        Fill out the form below to create your free listing
      </p>

      {/* Form Wrapper */}
      <div className="bg-card border border-border rounded-2xl p-6 sm:p-10 shadow-xl max-w-3xl mx-auto">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-7">
          {/* Emirate */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-muted-foreground">Emirate</label>

            <Controller
              name="emirate"
              control={control}
              render={({ field }) => (
                <CustomDropdown
                  options={emirates}
                  placeholder="Any Emirate"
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
              Plate Number
            </label>
            <input
              {...register("plateNumber")}
              placeholder="e.g. 1234"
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

          {/* Name */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-muted-foreground">Your Name</label>
            <input
              {...register("name")}
              placeholder="Your full name"
              className={`w-full bg-input border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground ${
                errors.name ? "border-destructive" : "border-border"
              }`}
            />
            {errors.name && (
              <p className="text-destructive text-xs">{errors.name.message}</p>
            )}
          </div>

          {/* Price */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-muted-foreground">
              Asking Price (AED)
            </label>
            <input
              {...register("price")}
              placeholder="e.g. 500000"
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
              Mobile Number (Whatsapp)
            </label>
            <input
              {...register("mobile")}
              placeholder="+971 5X xxx xxxx"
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
              Preferred Contact Method
            </label>

            <div className="flex items-center gap-8 mt-1">
              {(["phone", "whatsapp", "both"] as const).map((method) => (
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
                    className="border border-border rounded-sm data-[state=checked]:border-primary"
                  />
                  <span className="capitalize">{method}</span>
                </label>
              ))}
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
            disabled={loading}
            className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold hover:bg-primary/90 transition"
          >
            {loading ? "Listing..." : "List My Plate"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ListYourPlateForm;
