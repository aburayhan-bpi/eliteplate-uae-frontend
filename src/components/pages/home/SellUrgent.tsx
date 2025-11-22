"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

// Plate Codes According to Emirates
const EMIRATE_PLATE_CODES: Record<string, string[]> = {
  Dubai: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"],
  "Abu Dhabi": ["1", "2", "3", "4", "5", "6", "7"],
  Sharjah: ["A", "B", "C", "D", "E"],
  Ajman: ["A", "B", "C", "D"],
  Fujairah: ["A", "B", "C"],
  "Umm Al Quwain": ["A", "B", "C"],
  "Ras Al Khaimah": ["A", "B", "C", "D"],
};

// Zod Schema
const formSchema = z.object({
  emirate: z.string().min(1, "Emirate is required"),
  code: z.string().min(1, "Code is required"),
  number: z.string().regex(/^[0-9]{1,6}$/g, "Valid plate number required"),
  price: z.string().min(1, "Price is required"),
  phone: z
    .string()
    .regex(
      /^\\+971(50|52|54|55|56|58)[0-9]{7}$/,
      "Valid UAE phone number required"
    ),
});

type FormData = z.infer<typeof formSchema>;

export default function SellUrgentlySection() {
  const [selectedEmirate, setSelectedEmirate] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const emirateWatch = watch("emirate");

  const onSubmit = (data: FormData) => {
    console.log("📩 FORM SUBMITTED");
    console.table(data);
    alert("Instant Offer Request Submitted!");
  };

  return (
    <section className="w-full bg-[#0D0D0D] py-16 px-4 flex justify-center">
      <div className="w-full max-w-xl bg-[#111] p-8 rounded-xl shadow-lg border border-neutral-800">
        <h2 className="text-3xl md:text-4xl text-center font-semibold text-white">
          Need to Sell Urgently?
        </h2>
        <p className="text-center text-gray-300 mt-2 text-sm md:text-base max-w-md mx-auto">
          Get a no-obligation Buy Now price from our team — fast, fair, and
          private.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
          {/* Emirate */}
          <div>
            <label className="text-sm text-gray-300">Emirate</label>
            <select
              {...register("emirate")}
              className="w-full mt-1 bg-[#1A1A1A] text-gray-200 border border-neutral-700 rounded-lg px-4 py-3"
            >
              <option value="">Select Emirate</option>
              {Object.keys(EMIRATE_PLATE_CODES).map((em) => (
                <option key={em} value={em}>
                  {em}
                </option>
              ))}
            </select>
            {errors.emirate && (
              <p className="text-red-500 text-xs mt-1">
                {errors.emirate.message}
              </p>
            )}
          </div>

          {/* Plate Code + Number */}
          <div>
            <label className="text-sm text-gray-300">Plate Code + Number</label>
            <div className="flex gap-3 mt-1">
              <select
                {...register("code")}
                disabled={!emirateWatch}
                className="w-1/3 bg-[#1A1A1A] border border-neutral-700 text-gray-200 px-3 py-3 rounded-lg disabled:opacity-40"
              >
                <option value="">Code</option>
                {emirateWatch &&
                  EMIRATE_PLATE_CODES[emirateWatch]?.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
              </select>

              <input
                {...register("number")}
                placeholder="Number"
                className="w-2/3 bg-[#1A1A1A] border border-neutral-700 text-gray-200 px-4 py-3 rounded-lg"
              />
            </div>
            {errors.code && (
              <p className="text-red-500 text-xs mt-1">{errors.code.message}</p>
            )}
            {errors.number && (
              <p className="text-red-500 text-xs mt-1">
                {errors.number.message}
              </p>
            )}
          </div>

          {/* Asking Price */}
          <div>
            <label className="text-sm text-gray-300">Asking Price (AED)</label>
            <input
              {...register("price")}
              placeholder="Example: 50000"
              className="w-full mt-1 bg-[#1A1A1A] border border-neutral-700 text-gray-200 px-4 py-3 rounded-lg"
            />
            {errors.price && (
              <p className="text-red-500 text-xs mt-1">
                {errors.price.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm text-gray-300">
              Mobile Number (WhatsApp)
            </label>
            <input
              {...register("phone")}
              placeholder="+9715XXXXXXXX"
              className="w-full mt-1 bg-[#1A1A1A] border border-neutral-700 text-gray-200 px-4 py-3 rounded-lg"
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full mt-4 bg-[#DBA62B] hover:bg-[#c89522] transition text-black font-semibold py-3 rounded-lg"
          >
            Get Instant Offer
          </button>
        </form>
      </div>
    </section>
  );
}
