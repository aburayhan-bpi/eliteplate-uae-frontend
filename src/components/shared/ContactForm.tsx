/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const MESSAGE_MAX = 500 as const;

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(MESSAGE_MAX, `Message cannot exceed ${MESSAGE_MAX} characters`),
});

type ContactFormValues = z.infer<typeof ContactSchema>;

const ContactForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(ContactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
    mode: "onTouched",
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      //   console.log("Form submitted:", values);
      setIsSubmitted(true);
      reset();
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      //   console.error("Submission error:", error);
    }
  });

  const inputClasses = `
    w-full px-4 py-3 rounded-lg border border-gray-300 
    focus:outline-none focus:ring-2 focus:ring-[#1B22E5] focus:border-transparent
    transition-all duration-200 text-sm sm:text-base
    placeholder:text-gray-400
  `;

  const errorInputClasses = `
    w-full px-4 py-3 rounded-lg border-2 border-red-300 
    focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent
    transition-all duration-200 text-sm sm:text-base
    placeholder:text-gray-400 bg-red-50
  `;

  const messageValue = watch("message") ?? "";
  const remaining = MESSAGE_MAX - messageValue.length;

  return (
    <div className="w-full">
      {isSubmitted && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 text-sm sm:text-base font-medium">
            ✓ Thank you! Your message has been sent successfully.
          </p>
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4 sm:space-y-6" noValidate>
        {/* Name Field */}
        <div>
          <label
            htmlFor="name"
            className="block text-gray-700 font-medium mb-2 text-sm sm:text-base"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            aria-invalid={!!errors.name}
            {...register("name")}
            className={errors.name ? errorInputClasses : inputClasses}
            placeholder="Enter your full name"
            disabled={isSubmitting}
          />
          {errors.name && (
            <p className="mt-2 text-red-600 text-sm flex items-center">
              <span className="mr-1">⚠</span>
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label
            htmlFor="email"
            className="block text-gray-700 font-medium mb-2 text-sm sm:text-base"
          >
            E-mail
          </label>
          <input
            type="email"
            id="email"
            aria-invalid={!!errors.email}
            {...register("email")}
            className={errors.email ? errorInputClasses : inputClasses}
            placeholder="Enter your email address"
            disabled={isSubmitting}
          />
          {errors.email && (
            <p className="mt-2 text-red-600 text-sm flex items-center">
              <span className="mr-1">⚠</span>
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Subject Field */}
        <div>
          <label
            htmlFor="subject"
            className="block text-gray-700 font-medium mb-2 text-sm sm:text-base"
          >
            Subject
          </label>
          <input
            type="text"
            id="subject"
            aria-invalid={!!errors.subject}
            {...register("subject")}
            className={errors.subject ? errorInputClasses : inputClasses}
            placeholder="Enter the subject of your message"
            disabled={isSubmitting}
          />
          {errors.subject && (
            <p className="mt-2 text-red-600 text-sm flex items-center">
              <span className="mr-1">⚠</span>
              {errors.subject.message}
            </p>
          )}
        </div>

        {/* Message Field */}
        <div>
          <label
            htmlFor="message"
            className="block text-gray-700 font-medium mb-2 text-sm sm:text-base"
          >
            Message
          </label>
          <textarea
            id="message"
            rows={6}
            aria-invalid={!!errors.message}
            {...register("message")}
            maxLength={MESSAGE_MAX}
            className={`${
              errors.message ? errorInputClasses : inputClasses
            } resize-none`}
            placeholder="Enter your message here..."
            disabled={isSubmitting}
          />
          <div className="mt-2 flex items-center justify-between text-xs">
            {errors.message ? (
              <p className="text-red-600 flex items-center">
                <span className="mr-1">⚠</span>
                {errors.message.message}
              </p>
            ) : (
              <span className="text-gray-500">&nbsp;</span>
            )}
            <span
              className={`${
                remaining <= 50 ? "text-orange-600" : "text-gray-500"
              }`}
            >
              {messageValue.length}/{MESSAGE_MAX}
            </span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`
            w-full py-3 px-6 hover:cursor-pointer rounded-lg font-semibold text-white text-base
            transition-all duration-200 transform
            ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#1B22E5] hover:bg-[#1519C7] hover:scale-[1.02] active:scale-[0.98]"
            }
            focus:outline-none focus:ring-4 focus:ring-blue-200
            shadow-lg hover:shadow-xl
          `}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Submitting...
            </span>
          ) : (
            "Submit"
          )}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
