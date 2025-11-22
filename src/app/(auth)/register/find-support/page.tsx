// "use client";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { CheckCircle, ChevronRight, Eye, EyeOff } from "lucide-react";
// import React, { useCallback, useState } from "react";
// import {
//   FieldErrors,
//   useForm,
//   UseFormHandleSubmit,
//   UseFormRegister,
//   UseFormSetValue,
// } from "react-hook-form";
// import { z } from "zod";

// // Define the shape for validation
// const formSchema = z.object({
//   whoRequiresSupport: z.string().min(1, "Please select who requires support"),
//   ageConfirmation: z.string().min(1, "Please confirm age"),
//   governmentFunding: z.string().min(1, "Please select funding option"),
//   suburb: z.string().min(1, "Please enter a suburb/postcode"),
//   startTiming: z.string().min(1, "Please select start timing"),
//   firstName: z.string().min(2, "First name must be at least 2 characters"),
//   lastName: z.string().min(2, "Last name must be at least 2 characters"),
//   mobile: z.string().min(10, "Please enter a valid 10-digit mobile number"),
//   email: z.string().email("Please enter a valid email address"),
//   password: z
//     .string()
//     .min(8, "Password must be at least 8 characters")
//     .regex(
//       /^(?=.*[a-z])(?=.*[A-Z])(?=.*[@$!%*?&]).{8,}$/,
//       "Password must contain uppercase, lowercase, number, and special character"
//     ),
//   verificationCode: z
//     .string()
//     .regex(/^\d{6}$/, "Verification code must be 6 digits")
//     .optional()
//     .or(z.literal("")), // Allow empty string initially
//   termsAccepted: z
//     .boolean()
//     .refine((val) => val === true, "You must accept the terms"),
//   termsAcknowledged: z
//     .boolean()
//     .refine((val) => val === true, "You must acknowledge the terms"),
//   marketingConsent: z.boolean().optional(),
// });

// // Type for form data
// type FormData = z.infer<typeof formSchema>;

// // --- Shared Component Props ---

// // Base props for steps involving only selection and navigation
// interface SelectionStepProps {
//   formData: FormData;
//   setValue: UseFormSetValue<FormData>;
//   errors: FieldErrors<FormData>;
//   handleBack: () => void;
//   handleNext: () => void;
// }

// // Props for steps involving input fields
// interface InputStepProps extends SelectionStepProps {
//   register: UseFormRegister<FormData>;
//   trigger: (name: keyof FormData | Array<keyof FormData>) => Promise<boolean>;
//   handleSubmit: UseFormHandleSubmit<FormData>;
//   onSubmit: (data: FormData) => void;
//   isValid: boolean;
// }

// // --- Helper Components (Moved Outside) ---

// const StepperIndicator = ({
//   step,
//   currentStep,
// }: {
//   step: number;
//   currentStep: number;
// }) => (
//   <div
//     className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300 ${
//       step < currentStep
//         ? "bg-[#1B22E5] text-white"
//         : step === currentStep
//         ? "bg-[#1B22E5] text-white shadow-lg"
//         : "bg-gray-300 text-gray-600"
//     }`}
//   >
//     {step < currentStep ? <CheckCircle className="w-4 h-4" /> : step}
//   </div>
// );

// const StepperSeparator = ({ active }: { active: boolean }) => (
//   <div
//     className={`h-0.5 flex-1 transition-colors duration-300 ${
//       active ? "bg-[#1B22E5]" : "bg-gray-300"
//     }`}
//   />
// );

// const NavigationButtons = ({
//   onBack,
//   onNext,
//   isNextDisabled,
//   showBack = true,
//   nextLabel = "Next",
// }: {
//   onBack: () => void;
//   onNext: () => void;
//   isNextDisabled: boolean;
//   showBack?: boolean;
//   nextLabel?: string;
// }) => (
//   <div className="flex justify-end mt-6">
//     {showBack && (
//       <button
//         type="button"
//         onClick={onBack}
//         className="px-6 py-2 text-gray-600 hover:text-gray-900 font-medium transition-colors"
//       >
//         Back
//       </button>
//     )}
//     <button
//       type="button"
//       onClick={onNext}
//       disabled={isNextDisabled}
//       className="ml-3 px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
//     >
//       {nextLabel}
//     </button>
//   </div>
// );

// // --- Step Components (Moved Outside to fix re-render/focus issue) ---

// // Step 1: Who requires support?
// const Step1: React.FC<SelectionStepProps> = ({
//   formData,
//   setValue,
//   handleNext,
// }) => {
//   const options = [
//     { id: "me", label: "Me" },
//     {
//       id: "care-for",
//       label: "A person I care for (my spouse, a family member or friend)",
//     },
//     {
//       id: "coordinate",
//       label: "Individual under my care (I coordinate services)",
//     },
//   ];
//   return (
//     <div className="max-w-xl mx-auto space-y-6">
//       <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 text-center mb-6">
//         Let&apos;s get your account set up in just a few simple steps. Who
//         requires support?
//       </h2>
//       <div className="space-y-3">
//         {options.map((option) => (
//           <button
//             key={option.id}
//             type="button"
//             onClick={() =>
//               setValue("whoRequiresSupport", option.id, {
//                 shouldValidate: true,
//               })
//             }
//             className={`w-full flex items-center justify-between p-4 rounded-xl transition-all text-left border-2 ${
//               formData.whoRequiresSupport === option.id
//                 ? "bg-blue-50 border-blue-500 shadow-inner"
//                 : "bg-white border-gray-200 hover:border-blue-300 shadow-sm"
//             }`}
//           >
//             <span className="text-sm text-gray-700">{option.label}</span>
//             <ChevronRight className="w-5 h-5 text-[#1B22E5]" />
//           </button>
//         ))}
//       </div>
//       <NavigationButtons
//         onBack={() => {}} // No back on step 1
//         onNext={handleNext}
//         isNextDisabled={!formData.whoRequiresSupport}
//         showBack={false}
//       />
//     </div>
//   );
// };

// // Step 2: Age confirmation
// const Step2: React.FC<SelectionStepProps> = ({
//   formData,
//   setValue,
//   handleBack,
//   handleNext,
// }) => {
//   const options = [
//     { id: "yes", label: "Yes, I am 18 years or over" },
//     {
//       id: "no",
//       label:
//         "No, someone supporting me (such as a friend or family member) will manage my account",
//     },
//   ];
//   return (
//     <div className="max-w-xl mx-auto">
//       <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
//         <h2 className="text-2xl font-bold text-gray-900 text-center mb-4">
//           Are you over 18?
//         </h2>
//         <div className="bg-[#EAEAEA] rounded-lg p-4 mb-6">
//           <p className="text-sm">
//             To oversee a AbleAI account for yourself or someone you support
//             (like a friend or family member), you must be at least 18.
//           </p>
//         </div>
//         <div className="space-y-3">
//           {options.map((option) => (
//             <button
//               key={option.id}
//               type="button"
//               onClick={() =>
//                 setValue("ageConfirmation", option.id, { shouldValidate: true })
//               }
//               className={`w-full flex items-center justify-between p-4 rounded-xl transition-all text-left border-2 ${
//                 formData.ageConfirmation === option.id
//                   ? "bg-blue-50 border-blue-500 shadow-inner"
//                   : "bg-white border-gray-200 hover:border-blue-300 shadow-sm"
//               }`}
//             >
//               <span className="text-sm text-gray-700">{option.label}</span>
//               <ChevronRight className="w-5 h-5 text-[#1B22E5]" />
//             </button>
//           ))}
//         </div>
//         <NavigationButtons
//           onBack={handleBack}
//           onNext={handleNext}
//           isNextDisabled={!formData.ageConfirmation}
//         />
//       </div>
//     </div>
//   );
// };

// // Step 3: Government funding
// const Step3: React.FC<SelectionStepProps> = ({
//   formData,
//   setValue,
//   handleBack,
//   handleNext,
// }) => {
//   const options = [
//     "I have NDIS funding",
//     "I have a Home Care Package",
//     "I am waiting for funding",
//     "I am planning to pay privately",
//     "Other/Not sure",
//   ];
//   return (
//     <div className="max-w-xl mx-auto">
//       <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
//         <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">
//           Do you have government funding?
//         </h2>
//         <div className="space-y-3">
//           {options.map((option) => (
//             <button
//               key={option}
//               type="button"
//               onClick={() =>
//                 setValue("governmentFunding", option, { shouldValidate: true })
//               }
//               className={`w-full flex items-center justify-between p-4 rounded-xl transition-all text-left border-2 ${
//                 formData.governmentFunding === option
//                   ? "bg-blue-50 border-blue-500 shadow-inner"
//                   : "bg-white border-gray-200 hover:border-blue-300 shadow-sm"
//               }`}
//             >
//               <span className="text-sm text-gray-700">{option}</span>
//               <ChevronRight className="w-5 h-5 text-[#1B22E5]" />
//             </button>
//           ))}
//         </div>
//         <NavigationButtons
//           onBack={handleBack}
//           onNext={handleNext}
//           isNextDisabled={!formData.governmentFunding}
//         />
//       </div>
//     </div>
//   );
// };

// // Step 4: Suburb selection (Input Step)
// const Step4: React.FC<InputStepProps> = ({
//   register,
//   errors,
//   formData,
//   setValue,
//   handleBack,
//   handleNext,
//   trigger,
// }) => {
//   const [suggestions, setSuggestions] = useState<string[]>([]);
//   const isNextDisabled = !!errors.suburb || !formData.suburb.trim();

//   // Mock autocomplete (replace with API)
//   const handleSuburbChange = useCallback((value: string) => {
//     const mockSuggestions = [
//       "Sydney 2000",
//       "Melbourne 3000",
//       "Brisbane 4000",
//       "Perth 6000",
//       "Adelaide 5000",
//       "Hobart 7000",
//       "Darwin 0800",
//       "Canberra 2600",
//       "Parramatta 2150",
//       "Southport 4215",
//     ].filter((s) => s.toLowerCase().includes(value.toLowerCase()));
//     setSuggestions(value.length > 1 ? mockSuggestions : []);
//   }, []);

//   // Custom onChange to handle RHF and local state/suggestions
//   const {
//     ref,
//     onChange: rhfOnChange,
//     ...rest
//   } = register("suburb", {
//     setValueAs: (value: string) => value.trim(),
//   });

//   const handleInputChange = useCallback(
//     async (e: React.ChangeEvent<HTMLInputElement>) => {
//       await rhfOnChange(e);
//       handleSuburbChange(e.target.value);
//       // Trigger validation on change to update error state instantly
//       trigger("suburb");
//     },
//     [rhfOnChange, handleSuburbChange, trigger]
//   );

//   const handleSuggestionClick = useCallback(
//     (suggestion: string) => {
//       setValue("suburb", suggestion, { shouldValidate: true });
//       setSuggestions([]);
//     },
//     [setValue]
//   );

//   const handleNextClick = async () => {
//     // Manually validate before moving
//     const isValid = await trigger("suburb");
//     if (isValid) handleNext();
//   };

//   return (
//     <div className="max-w-xl mx-auto">
//       <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
//         <h2 className="text-2xl font-bold text-gray-900 text-center mb-4">
//           What suburb will support usually take place?
//         </h2>
//         <p className="text-sm text-gray-600 text-center mb-6">
//           Start typing the suburb or postcode and select from the list.
//         </p>
//         <div className="relative">
//           <input
//             ref={ref}
//             {...rest}
//             value={formData.suburb}
//             onChange={handleInputChange}
//             className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-shadow duration-200"
//             placeholder="Enter suburb or postcode (e.g., Sydney 2000)"
//           />
//           {suggestions.length > 0 && (
//             <ul className="absolute z-10 w-full bg-white border border-gray-200 rounded-xl mt-1 max-h-40 overflow-y-auto shadow-lg">
//               {suggestions.map((suggestion) => (
//                 <li
//                   key={suggestion}
//                   className="p-3 hover:bg-blue-50 cursor-pointer text-sm text-gray-700 border-b border-gray-100 last:border-b-0 transition-colors"
//                   onClick={() => handleSuggestionClick(suggestion)}
//                 >
//                   {suggestion}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//         {errors.suburb && (
//           <p className="text-red-500 text-sm mt-2">{errors.suburb.message}</p>
//         )}
//         <div className="flex justify-between mt-6">
//           <button
//             type="button"
//             onClick={handleBack}
//             className="px-6 py-2 text-gray-600 hover:text-gray-900 font-medium"
//           >
//             Back
//           </button>
//           <button
//             type="button"
//             onClick={handleNextClick}
//             disabled={isNextDisabled}
//             className="ml-3 px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             Next
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Step 5: Start timing
// const Step5: React.FC<SelectionStepProps> = ({
//   formData,
//   setValue,
//   handleBack,
//   handleNext,
// }) => {
//   const options = [
//     "I'm ready to start within the next 4 weeks",
//     "I'm not ready yet - maybe after 4 weeks",
//   ];
//   return (
//     <div className="max-w-xl mx-auto">
//       <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
//         <h2 className="text-2xl font-bold text-gray-900 text-center mb-4">
//           When would you like to start looking for support?
//         </h2>
//         <p className="text-sm text-gray-600 text-center mb-6">
//           Start typing the suburb or postcode and select from the list.
//         </p>
//         <div className="space-y-3">
//           {options.map((option) => (
//             <button
//               key={option}
//               type="button"
//               onClick={() =>
//                 setValue("startTiming", option, { shouldValidate: true })
//               }
//               className={`w-full flex items-center justify-between p-4 rounded-xl transition-all text-left border-2 ${
//                 formData.startTiming === option
//                   ? "bg-blue-50 border-blue-500 shadow-inner"
//                   : "bg-white border-gray-200 hover:border-blue-300 shadow-sm"
//               }`}
//             >
//               <span className="text-sm text-gray-700">{option}</span>
//               <ChevronRight className="w-5 h-5 text-gray-400" />
//             </button>
//           ))}
//         </div>
//         <NavigationButtons
//           onBack={handleBack}
//           onNext={handleNext}
//           isNextDisabled={!formData.startTiming}
//         />
//       </div>
//     </div>
//   );
// };

// // Step 6: User details form (This is the fixed component)
// const Step6: React.FC<
//   InputStepProps & {
//     showPassword: boolean;
//     setShowPassword: (show: boolean) => void;
//   }
// > = ({
//   register,
//   errors,
//   formData,
//   showPassword,
//   setShowPassword,
//   handleBack,
//   handleSubmit,
//   onSubmit,
//   isValid,
// }) => (
//   <div className="max-w-xl mx-auto">
//     {/* Using an outer form wrapper for RHF to handle validation on submit */}
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100"
//     >
//       <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
//         Please provide your details
//       </h2>
//       <div className="space-y-5">
//         {/* First Name */}
//         <div>
//           <label
//             htmlFor="firstName"
//             className="block text-sm font-medium text-gray-700 mb-2"
//           >
//             First Name
//           </label>
//           <input
//             id="firstName"
//             type="text"
//             // The fix: register is stable because Step6 is a stable component
//             {...register("firstName")}
//             className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-shadow duration-200"
//             autoComplete="given-name"
//           />
//           {errors.firstName && (
//             <p className="text-red-500 text-sm mt-1">
//               {errors.firstName.message}
//             </p>
//           )}
//         </div>

//         {/* Last Name */}
//         <div>
//           <label
//             htmlFor="lastName"
//             className="block text-sm font-medium text-gray-700 mb-2"
//           >
//             Last Name
//           </label>
//           <input
//             id="lastName"
//             type="text"
//             {...register("lastName")}
//             className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-shadow duration-200"
//             autoComplete="family-name"
//           />
//           {errors.lastName && (
//             <p className="text-red-500 text-sm mt-1">
//               {errors.lastName.message}
//             </p>
//           )}
//         </div>

//         {/* Mobile Number */}
//         <div>
//           <label
//             htmlFor="mobile"
//             className="block text-sm font-medium text-gray-700 mb-2"
//           >
//             Mobile Number
//           </label>
//           <input
//             id="mobile"
//             type="tel"
//             {...register("mobile")}
//             className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-shadow duration-200"
//             autoComplete="tel"
//           />
//           {errors.mobile && (
//             <p className="text-red-500 text-sm mt-1">{errors.mobile.message}</p>
//           )}
//         </div>

//         {/* Email */}
//         <div>
//           <label
//             htmlFor="email"
//             className="block text-sm font-medium text-gray-700 mb-2"
//           >
//             Email
//           </label>
//           <input
//             id="email"
//             type="email"
//             {...register("email")}
//             className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-shadow duration-200"
//             autoComplete="email"
//           />
//           {errors.email && (
//             <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
//           )}
//         </div>

//         {/* Password */}
//         <div>
//           <label
//             htmlFor="password"
//             className="block text-sm font-medium text-gray-700 mb-2"
//           >
//             Password
//           </label>
//           <p className="text-xs text-gray-500 mb-2">
//             Set a password with at least 8 characters, including uppercase,
//             lowercase, number, and symbol.
//           </p>
//           <div className="relative">
//             <input
//               id="password"
//               type={showPassword ? "text" : "password"}
//               {...register("password")}
//               className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none pr-10 transition-shadow duration-200"
//               autoComplete="new-password"
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600 transition-colors hover:cursor-pointer"
//               aria-label={showPassword ? "Hide password" : "Show password"}
//             >
//               {showPassword ? (
//                 <Eye className="w-5 h-5" />
//               ) : (
//                 <EyeOff className="w-5 h-5" />
//               )}
//             </button>
//           </div>
//           {errors.password && (
//             <p className="text-red-500 text-xs my-2">
//               {errors.password.message}
//             </p>
//           )}

//           {/* Password Strength Indicator (Visual feedback for better UX) */}
//           <div className="mt-2">
//             <div className="h-1 bg-gray-200 rounded overflow-hidden">
//               <div
//                 className={`h-full rounded transition-all duration-300 ${
//                   formData.password.length < 8
//                     ? "bg-red-400 w-1/4"
//                     : formData.password.length < 12
//                     ? "bg-yellow-400 w-2/3"
//                     : "bg-green-400 w-full"
//                 }`}
//               ></div>
//             </div>
//             <p className="text-xs text-gray-600 mt-1 flex items-center gap-1">
//               {formData.password.length >= 8 ? (
//                 <span className=" text-green-600">✓ Strong enough</span>
//               ) : (
//                 <span className="text-red-600">
//                   ⚠️ Minimum 8 characters required.
//                 </span>
//               )}
//             </p>
//           </div>
//         </div>

//         {/* Terms & Conditions */}
//         <div className="bg-gray-50 rounded-lg p-4">
//           <p className="text-xs font-semibold text-gray-900 mb-2">
//             Important Information
//           </p>
//           <p className="text-xs text-gray-600 mb-3">
//             By joining AbleAI, you agree to our Client Terms of Use and Privacy
//             Policy.
//           </p>
//         </div>

//         <div className="space-y-3">
//           <label className="flex items-start gap-2 text-xs text-gray-700 cursor-pointer">
//             <input
//               type="checkbox"
//               {...register("termsAccepted")}
//               className="mt-0 w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500"
//             />
//             <span>
//               I agree to AbleAI&apos;s{" "}
//               <span className="text-[#1B22E5]">Client Terms of Use</span> and{" "}
//               <span className="text-[#1B22E5]">Privacy Policy</span>, and
//               confirm that I have read AbleAI&apos;s{" "}
//               <span className="text-[#1B22E5]">Privacy Collection Notice</span>.
//             </span>
//           </label>
//           {errors.termsAccepted && (
//             <p className="text-red-500 text-sm ml-6">
//               {errors.termsAccepted.message}
//             </p>
//           )}

//           <label className="flex items-start gap-2 text-xs text-gray-700 cursor-pointer">
//             <input
//               type="checkbox"
//               {...register("termsAcknowledged")}
//               className="mt-0 w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500"
//             />
//             <span>
//               I acknowledge that AbleAI&apos;s{" "}
//               <span className="text-[#1B22E5]">Client Terms of use</span>{" "}
//               include the important terms described above.
//             </span>
//           </label>
//           {errors.termsAcknowledged && (
//             <p className="text-red-500 text-sm ml-6">
//               {errors.termsAcknowledged.message}
//             </p>
//           )}

//           <label className="flex items-start gap-2 text-xs text-gray-700 cursor-pointer">
//             <input
//               type="checkbox"
//               {...register("marketingConsent")}
//               className="mt-0 w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500"
//             />
//             <span>
//               Keep me up to date about the AbleAI community and other offers
//               (Optional).
//             </span>
//           </label>
//         </div>
//       </div>

//       <div className="flex justify-between mt-8">
//         <button
//           type="button"
//           onClick={handleBack}
//           className="px-6 py-2 text-gray-600 hover:text-gray-900 font-medium transition-colors"
//         >
//           Back
//         </button>
//         <button
//           type="submit"
//           disabled={!isValid}
//           className="ml-3 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           Create Account
//         </button>
//       </div>
//     </form>
//   </div>
// );

// // Step 7: Verification code
// const Step7: React.FC<InputStepProps> = ({
//   register,
//   errors,
//   formData,
//   handleSubmit,
//   onSubmit,
//   isValid,
//   handleBack,
// }) => {
//   // Use a local state for the input value to ensure immediate feedback on length
//   const verificationCode = formData.verificationCode || "";

//   return (
//     <div className="max-w-md mx-auto">
//       <form
//         onSubmit={handleSubmit(onSubmit)}
//         className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 text-center"
//       >
//         <h2 className="text-xl font-bold text-gray-900 mb-2">
//           We just sent a 6-digit verification code to
//         </h2>
//         <p className="text-lg font-semibold text-blue-600 mb-6">
//           {formData.mobile}
//         </p>
//         <div>
//           <label
//             htmlFor="verificationCode"
//             className="block text-sm font-medium text-gray-700 mb-2 text-left"
//           >
//             Enter verification code
//           </label>
//           <input
//             id="verificationCode"
//             type="text"
//             // The fix: register is stable because Step7 is a stable component
//             {...register("verificationCode")}
//             placeholder="000000"
//             maxLength={6}
//             className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-center text-xl font-mono tracking-widest transition-shadow duration-200"
//             // Use 'inputMode' for better mobile keyboard experience
//             inputMode="numeric"
//             autoComplete="one-time-code"
//           />
//           {errors.verificationCode && (
//             <p className="text-red-500 text-sm mt-2">
//               {errors.verificationCode.message}
//             </p>
//           )}
//         </div>
//         <p className="text-sm text-gray-500 mt-4">
//           Didn&apos;t receive it?{" "}
//           <button
//             type="button"
//             className="text-blue-600 hover:text-blue-700 font-medium"
//           >
//             Resend Code
//           </button>
//         </p>
//         <div className="flex justify-between mt-6">
//           <button
//             type="button"
//             onClick={handleBack}
//             className="px-6 py-2 text-gray-600 hover:text-gray-900 font-medium"
//           >
//             Back
//           </button>
//           <button
//             type="submit"
//             // Check if the code is exactly 6 digits (simple check, RHF handles final validation)
//             disabled={verificationCode.length !== 6 || !isValid}
//             className="ml-3 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             Verify & Finish
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// // --- Main Flow Component ---

// const CompleteSignupFlow = () => {
//   const [currentStep, setCurrentStep] = useState(1);
//   const [showPassword, setShowPassword] = useState(false);

//   // Total major steps (for the indicator, not the actual flow steps 1-7)
//   const totalStepperSteps = 3;

//   const {
//     register,
//     handleSubmit,
//     setValue,
//     watch,
//     formState: { errors, isValid },
//     trigger,
//   } = useForm<FormData>({
//     resolver: zodResolver(formSchema),
//     // Use onSubmit for final steps, but 'onChange' for instant feedback
//     mode: "onBlur",
//     defaultValues: {
//       whoRequiresSupport: "",
//       ageConfirmation: "",
//       governmentFunding: "",
//       suburb: "",
//       startTiming: "",
//       firstName: "",
//       lastName: "",
//       mobile: "",
//       email: "",
//       password: "",
//       verificationCode: "",
//       termsAccepted: false,
//       termsAcknowledged: false,
//       marketingConsent: false,
//     },
//   });

//   const formData = watch();

//   // Map step number to the RHF fields that must be validated before moving to the next
//   const stepValidationMap: { [key: number]: Array<keyof FormData> } = {
//     // Selection steps rely on the 'Next' button check, but we can still trigger a full form validation check if needed.
//     // For simplicity and matching the original flow's intent (only check if option is selected):
//     // 1: [], 2: [], 3: [], 5: [],
//     4: ["suburb"], // Input step needs explicit trigger
//     6: [
//       "firstName",
//       "lastName",
//       "mobile",
//       "email",
//       "password",
//       "termsAccepted",
//       "termsAcknowledged",
//     ], // All fields in the details step
//   };

//   const handleNext = async () => {
//     // Only trigger validation for steps that rely on inputs/validation before moving
//     if (stepValidationMap[currentStep]) {
//       const fieldsToValidate = stepValidationMap[currentStep];
//       const isValidStep = await trigger(fieldsToValidate, {
//         shouldFocus: true,
//       });

//       if (!isValidStep) {
//         console.error(
//           "Validation failed for current step fields:",
//           fieldsToValidate
//         );
//         return; // Stop if validation fails
//       }
//     }

//     // For selection steps (1, 2, 3, 5), we rely on the button's disabled state
//     if (currentStep < 7) {
//       setCurrentStep(currentStep + 1);
//     }
//   };

//   const handleBack = () => {
//     if (currentStep > 1) {
//       setCurrentStep(currentStep - 1);
//     }
//   };

//   const onSubmit = (data: FormData) => {
//     if (currentStep === 7) {
//       // Final submission logic: this is where you send all 'data' to your backend
//       console.log("🔥 Final Form Submission Data:", data);
//       alert("✅ Verification Complete! See console for final data payload.");
//     } else {
//       // This case should be handled by Step 6 submit button (Create Account)
//       // which moves to Step 7 (Verification).
//       setCurrentStep(7);
//     }
//   };

//   // Centralized props object for cleaner passing
//   const stepProps = {
//     register,
//     errors,
//     formData,
//     setValue,
//     handleBack,
//     handleNext,
//     trigger,
//     handleSubmit,
//     onSubmit,
//     isValid,
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4 font-sans antialiased">
//       <div className="max-w-4xl mx-auto">
//         {/* Logo and Header */}
//         <div className="mb-10 text-center">
//           <h1 className="text-3xl font-extrabold text-blue-700 tracking-wide">
//             Able AI Sign Up
//           </h1>
//           <p className="text-gray-500 mt-1">
//             Join the community in a few simple steps.
//           </p>
//         </div>

//         {/* Stepper Indicator */}
//         <div className="mb-16 max-w-2xl mx-auto">
//           <div className="flex items-center justify-between w-full">
//             {[1, 2, 3].map((step, index) => (
//               <React.Fragment key={step}>
//                 <StepperIndicator
//                   step={step}
//                   currentStep={Math.ceil(currentStep / 2.5)} // Grouping steps visually
//                 />
//                 {index < totalStepperSteps - 1 && (
//                   <StepperSeparator
//                     active={Math.ceil(currentStep / 2.5) > step}
//                   />
//                 )}
//               </React.Fragment>
//             ))}
//           </div>
//         </div>

//         {/* Step Content Rendering */}
//         <div className="animate-in fade-in duration-500">
//           {/* We use the key prop to ensure React re-renders the step content smoothly */}
//           {currentStep === 1 && <Step1 key={1} {...stepProps} />}
//           {currentStep === 2 && <Step2 key={2} {...stepProps} />}
//           {currentStep === 3 && <Step3 key={3} {...stepProps} />}
//           {currentStep === 4 && <Step4 key={4} {...stepProps} />}
//           {currentStep === 5 && <Step5 key={5} {...stepProps} />}

//           {currentStep === 6 && (
//             <Step6
//               key={6}
//               {...stepProps}
//               showPassword={showPassword}
//               setShowPassword={setShowPassword}
//             />
//           )}

//           {currentStep === 7 && <Step7 key={7} {...stepProps} />}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CompleteSignupFlow;


import CompleteSignupFlow from '@/components/signup-flow/CompleteSignupFlow';

export default function FindSupportPage() {
  return <CompleteSignupFlow />;
}
