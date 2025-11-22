"use client";

import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { CustomDropdown } from "@/components/shared/CustomDropdown";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const emirates = [
  { value: "Abu Dhabi", label: "Abu Dhabi" },
  { value: "Dubai", label: "Dubai" },
  { value: "Sharjah", label: "Sharjah" },
  { value: "Ajman", label: "Ajman" },
  { value: "Fujairah", label: "Fujairah" },
  { value: "Ras al Khaimah", label: "Ras al Khaimah" },
  { value: "Umm al Quwain", label: "Umm al Quwain" },
];

const formSchema = z
  .object({
    emirate: z.string().min(1, "Please select an emirate"),
    plateCode: z.string().min(1, "Code is required"),
    plateNumber: z
      .string()
      .min(1, "Number is required")
      .max(5, "Max 5 digits")
      .regex(/^\d+$/, "Must be a number"),
    price: z
      .string()
      .min(1, "Price is required")
      .regex(/^\d+$/, "Must be a valid amount"),
    mobile: z
      .string()
      .min(1, "Mobile number is required")
      .regex(
        /^(?:\+971|0)?5[0-9]{8}$/,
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
      if (data.plateCode.length > 4) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Code is too long",
          path: ["plateCode"],
        });
      }
    }
  });

export function SellUrgent() {
  // message
  const [message, setMessage] = useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      emirate: "",
      plateCode: "",
      plateNumber: "",
      price: "",
      mobile: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("Form Submitted:", values);
    // toast.success(
    //   "Request submitted successfully! We will contact you shortly."
    // );
    form.reset();
    setMessage("Request submitted successfully! We will contact you shortly.");

    setTimeout(() => {
      setMessage("");
    }, 4000);
  }

  return (
    <div className="w-full max-w-xl p-6 mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-semibold text-white mb-2">
          Need to Sell Urgently?
        </h1>
        <p className="text-zinc-400 text-sm leading-relaxed">
          Get a no-obligation Buy Now price from our team fast, fair, and
          private.
        </p>
      </div>

      <div className="bg-[#121212] rounded-2xl p-6 border border-zinc-800/50 shadow-xl">
        {/* message */}
        {/* <div className="flex items-center justify-end h-4">
          <p
            className={`text-xs text-green-500 transition-all duration-500 ${
              message ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
            }`}
          >
            {message || " "}
          </p>
        </div> */}
        <div className="flex items-center justify-end h-4">
          <AnimatePresence>
            {message && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.3 }}
                className="text-xs text-green-500"
              >
                {message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-5 pt-0"
          >
            <FormField
              control={form.control}
              name="emirate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-zinc-400 text-xs font-normal ml-1">
                    Emirate
                  </FormLabel>
                  <FormControl>
                    <CustomDropdown
                      options={emirates}
                      placeholder="Select Emirate"
                      value={field.value}
                      onChange={field.onChange}
                      className="w-full"
                      triggerClassName="bg-secondary hover:bg-primary/5 border-zinc-800 text-zinc-300 h-12 rounded-lg transition-colors duration-300"
                      dropdownClassName="bg-[#1A1A1A] border-zinc-800"
                      optionClassName="hover:bg-zinc-800 text-zinc-300 border-zinc-800"
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-xs" />
                </FormItem>
              )}
            />

            <div className="space-y-2">
              <FormLabel className="text-zinc-400 text-xs font-normal ml-1">
                Plate Code+ Number
              </FormLabel>
              <div className="flex gap-3">
                <FormField
                  control={form.control}
                  name="plateCode"
                  render={({ field }) => (
                    <FormItem className="w-1/3">
                      <FormControl>
                        <Input
                          placeholder="Code"
                          className="bg-[#1A1A1A] border-zinc-800 text-zinc-300 h-12 rounded-lg placeholder:text-zinc-600 focus-visible:ring-zinc-700 focus-visible:border-zinc-600"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-xs" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="plateNumber"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input
                          placeholder="Number"
                          className="bg-[#1A1A1A] border-zinc-800 text-zinc-300 h-12 rounded-lg placeholder:text-zinc-600 focus-visible:ring-zinc-700 focus-visible:border-zinc-600"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-xs" />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-zinc-400 text-xs font-normal ml-1">
                    Asking Price
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="AED"
                      className="bg-[#1A1A1A] border-zinc-800 text-zinc-300 h-12 rounded-lg placeholder:text-zinc-600 focus-visible:ring-zinc-700 focus-visible:border-zinc-600"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="mobile"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-zinc-400 text-xs font-normal ml-1">
                    Mobile Number(Whatsapp)
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="+971 5X xxx xxxx"
                      className="bg-[#1A1A1A] border-zinc-800 text-zinc-300 h-12 rounded-lg placeholder:text-zinc-600 focus-visible:ring-zinc-700 focus-visible:border-zinc-600"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-xs" />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full h-12 hover:cursor-pointer bg-[#C5A034] hover:bg-[#D4AF37] text-black font-bold text-base rounded-lg mt-4 transition-colors duration-200"
            >
              Get Instant Offer
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
