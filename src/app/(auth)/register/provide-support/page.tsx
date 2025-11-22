// "use client";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { CheckCircle, ChevronRight, Eye, EyeOff, Search } from "lucide-react";
// import React, { useCallback, useRef, useState } from "react";
// import ReCAPTCHA from "react-google-recaptcha";
// import {
//   FieldErrors,
//   useForm,
//   UseFormHandleSubmit,
//   UseFormRegister,
//   UseFormSetValue,
// } from "react-hook-form";
// import { z } from "zod";

// /* ======================
//    Zod schema (no notRobot)
//    ====================== */
// const formSchema = z.object({
//   location: z.string().min(1, "Please enter a suburb/postcode"),
//   mainService: z.string().min(1, "Please select a main service"),
//   workHours: z.string().min(1, "Please select work hours"),
//   firstName: z.string().min(2, "First name must be at least 2 characters"),
//   lastName: z.string().min(2, "Last name must be at least 2 characters"),
//   mobile: z.string().min(10, "Please enter a valid 10-digit mobile number"),
//   email: z.string().email("Please enter a valid email address"),
//   password: z
//     .string()
//     .min(8, "Password must be at least 8 characters")
//     .regex(
//       /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
//       "Password must contain uppercase, lowercase, number, and special character"
//     ),
//   verificationCode: z
//     .string()
//     .regex(/^\d{6}$/, "Verification code must be 6 digits")
//     .optional()
//     .or(z.literal("")),
//   agreeTerms: z
//     .boolean()
//     .refine((val) => val === true, "You must accept the terms"),
//   agreeImportantTerms: z
//     .boolean()
//     .refine((val) => val === true, "You must acknowledge the terms"),
//   subscribeUpdates: z.boolean().optional(),
// });

// type FormData = z.infer<typeof formSchema>;

// /* ======================
//    Common UI bits
//    ====================== */
// interface SelectionStepProps {
//   formData: FormData;
//   setValue: UseFormSetValue<FormData>;
//   errors: FieldErrors<FormData>;
//   handleBack: () => void;
//   handleNext: () => void;
// }

// interface InputStepProps extends SelectionStepProps {
//   register: UseFormRegister<FormData>;
//   trigger: (name: keyof FormData | Array<keyof FormData>) => Promise<boolean>;
//   handleSubmit: UseFormHandleSubmit<FormData>;
//   onSubmit: (data: FormData) => void;
//   isValid: boolean;
// }

// const StepperIndicator = ({
//   step,
//   currentStep,
// }: {
//   step: number;
//   currentStep: number;
// }) => (
//   <div
//     className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300 ${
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
//       active ? "bg-blue-600" : "bg-gray-300"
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
//   <div className="flex justify-between mt-6">
//     {showBack && (
//       <button
//         type="button"
//         onClick={onBack}
//         className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
//       >
//         Back
//       </button>
//     )}
//     <button
//       type="button"
//       onClick={onNext}
//       disabled={isNextDisabled}
//       className="px-8 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
//     >
//       {nextLabel}
//     </button>
//   </div>
// );

// /* ======================
//    Steps
//    ====================== */

// // Step 1: Location
// const Step1: React.FC<InputStepProps> = ({
//   register,
//   errors,
//   formData,
//   handleNext,
//   trigger,
// }) => {
//   const { ref, onChange, ...rest } = register("location", {
//     setValueAs: (value: string) => value.trim(),
//   });

//   const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     await onChange(e);
//     await trigger("location");
//   };

//   const handleNextClick = async () => {
//     const isValid = await trigger("location");
//     if (isValid) handleNext();
//   };

//   return (
//     <div className="max-w-xl mx-auto">
//       <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
//         <h2 className="text-xl font-bold text-gray-900 text-center mb-6">
//           Where are you located?
//         </h2>
//         <div className="mb-1">
//           <label className="block text-sm text-gray-700 mb-2">
//             Postcode/Suburb*
//           </label>
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
//             <input
//               type="text"
//               ref={ref}
//               {...rest}
//               onChange={handleInputChange}
//               value={formData.location}
//               placeholder="Search"
//               className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-shadow duration-200"
//             />
//           </div>
//           {errors.location && (
//             <p className="text-red-500 text-sm mt-2">
//               {errors.location.message}
//             </p>
//           )}
//         </div>
//         <NavigationButtons
//           onBack={() => {}}
//           onNext={handleNextClick}
//           isNextDisabled={!!errors.location || !formData.location.trim()}
//           showBack={false}
//         />
//       </div>
//     </div>
//   );
// };

// // Step 2: Main Service
// const Step2: React.FC<SelectionStepProps> = ({
//   formData,
//   setValue,
//   handleBack,
//   handleNext,
//   errors,
// }) => {
//   const options = [
//     {
//       id: "nursing",
//       label: "Nursing",
//       desc: "Individual under my care (enrollment account)",
//     },
//     {
//       id: "allied-health",
//       label: "Allied Health",
//       desc: "I am an occupational therapist, physiotherapist, psychologist, or speech pathologist",
//     },
//     {
//       id: "personal-care",
//       label: "Personal Care",
//       desc: "I have a Certificate III or IV in Aged Care or Disability Support (or similar) or a minimum of 2 years of equivalent paid experience.",
//     },
//     {
//       id: "daily-living",
//       label: "Daily living, social and community activities",
//       desc: "I would like to provide social support, housework, transport or meal preparation.",
//     },
//     { id: "others", label: "Others", desc: "" },
//   ];

//   return (
//     <div className="max-w-md mx-auto">
//       <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
//         <h2 className="text-lg font-bold text-gray-900 text-center mb-6">
//           What is the main service you would like to provide on AbleAI? *
//         </h2>
//         <div className="space-y-3">
//           {options.map((option) => (
//             <button
//               key={option.id}
//               type="button"
//               onClick={() =>
//                 setValue("mainService", option.id, { shouldValidate: true })
//               }
//               className={`w-full flex items-start justify-between p-4 rounded-xl transition-all text-left ${
//                 formData.mainService === option.id
//                   ? "bg-blue-50 border-2 border-blue-500"
//                   : "bg-white border border-gray-200 hover:border-gray-300"
//               }`}
//             >
//               <div className="flex-1">
//                 <div className="font-medium text-gray-900 text-sm mb-1">
//                   {option.label}
//                 </div>
//                 {option.desc && (
//                   <div className="text-xs text-gray-600">{option.desc}</div>
//                 )}
//               </div>
//               <ChevronRight className="w-5 h-5 text-[#1B22E5] flex-shrink-0 mt-1" />
//             </button>
//           ))}
//         </div>
//         {errors.mainService && (
//           <p className="text-red-500 text-sm mt-2">
//             {errors.mainService.message}
//           </p>
//         )}
//         <NavigationButtons
//           onBack={handleBack}
//           onNext={handleNext}
//           isNextDisabled={!formData.mainService}
//         />
//       </div>
//     </div>
//   );
// };

// // Step 3: Fit Assessment
// const Step3: React.FC<SelectionStepProps> = ({ handleNext }) => {
//   return (
//     <div className="max-w-md mx-auto">
//       <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
//         <h2 className="text-xl font-bold text-gray-900 text-center mb-4">
//           Based on your responses, you&apos;d be a great fit for AbleAI
//         </h2>
//         <p className="text-sm text-gray-600 mb-6">
//           Before signing up, it&apos;s important to remember:
//         </p>
//         <div className="space-y-4 text-sm">
//           <div>
//             <p className="font-semibold text-gray-900 mb-2">
//               You won&apos;t be a AbleAI employee:
//             </p>
//             <ul className="space-y-2 text-gray-700 ml-4">
//               <li className="flex items-start">
//                 <span className="mr-2">•</span>
//                 <span>
//                   You&apos;ll be your own boss and an independent contractor
//                 </span>
//               </li>
//               <li className="flex items-start">
//                 <span className="mr-2">•</span>
//                 <span>
//                   You&apos;ll have to self invest to join an Australian Business
//                   Number (ABN)
//                 </span>
//               </li>
//               <li className="flex items-start">
//                 <span className="mr-2">•</span>
//                 <span>You&apos;ll be responsible for your tax and super</span>
//               </li>
//             </ul>
//           </div>
//           <div>
//             <p className="font-semibold text-gray-900 mb-2">
//               Here&apos;s what else you&apos;ll need to get approved on AbleAI:
//             </p>
//             <ul className="space-y-2 text-gray-700 ml-4">
//               <li className="flex items-start">
//                 <span className="mr-2">•</span>
//                 <span>
//                   An NDIS Worker Screening Check (for all services, excluding
//                   aged care)
//                 </span>
//               </li>
//               <li className="flex items-start">
//                 <span className="mr-2">•</span>
//                 <span>At least 2 professional or character references</span>
//               </li>
//               <li className="flex items-start">
//                 <span className="mr-2">•</span>
//                 <span>
//                   The relevant qualifications for the services you want to
//                   provide
//                 </span>
//               </li>
//               <li className="flex items-start">
//                 <span className="mr-2">•</span>
//                 <span>
//                   For Tasmania and ACT: a valid Working with Vulnerable People
//                   (WVP) card
//                 </span>
//               </li>
//               <li className="flex items-start">
//                 <span className="mr-2">•</span>
//                 <span>
//                   A Working with Children Check, if you want to work with
//                   children (under 18)
//                 </span>
//               </li>
//               <li className="flex items-start">
//                 <span className="mr-2">•</span>
//                 <span>A profile photo and a short bio</span>
//               </li>
//             </ul>
//           </div>
//         </div>
//         <button
//           type="button"
//           onClick={handleNext}
//           className="w-full mt-8 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-300"
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// // Step 4: Work Hours (previously Step 5)
// const Step4: React.FC<
//   SelectionStepProps & { errors: FieldErrors<FormData> }
// > = ({ formData, setValue, handleBack, handleNext, errors }) => {
//   const options = [
//     "Immediately",
//     "Within the next 2 weeks",
//     "In 2-4 weeks",
//     "Later than 4 weeks",
//     "I'm not sure",
//   ];

//   return (
//     <div className="max-w-xl mx-auto">
//       <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
//         <h2 className="text-lg font-bold text-gray-900 text-center mb-6">
//           How many hours a week would you like to work on the platform? *
//         </h2>
//         <div className="space-y-3">
//           {options.map((option) => (
//             <button
//               key={option}
//               type="button"
//               onClick={() =>
//                 setValue("workHours", option, { shouldValidate: true })
//               }
//               className={`w-full flex items-center justify-between p-4 rounded-xl transition-all text-left ${
//                 formData.workHours === option
//                   ? "bg-blue-50 border-2 border-blue-500"
//                   : "bg-white border border-gray-200 hover:border-gray-300"
//               }`}
//             >
//               <span className="text-sm text-gray-700">{option}</span>
//               <ChevronRight className="w-5 h-5 text-[#1B22E5]" />
//             </button>
//           ))}
//         </div>
//         {errors.workHours && (
//           <p className="text-red-500 text-sm mt-2">
//             {errors.workHours.message}
//           </p>
//         )}
//         <NavigationButtons
//           onBack={handleBack}
//           onNext={handleNext}
//           isNextDisabled={!formData.workHours}
//         />
//       </div>
//     </div>
//   );
// };

// // Step 5: User Details + reCAPTCHA v2 checkbox (previously Step 6)
// const Step5: React.FC<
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
// }) => {
//   // reCAPTCHA refs/state
//   const recaptchaRef = useRef<ReCAPTCHA | null>(null);
//   const [captchaToken, setCaptchaToken] = useState<string | null>(null);

//   const handleCaptchaChange = (value: string | null) => {
//     setCaptchaToken(value);
//     console.log("reCAPTCHA token (onChange):", value);
//   };
//   const handleCaptchaExpired = () => {
//     setCaptchaToken(null);
//     console.warn("reCAPTCHA expired");
//   };
//   const handleCaptchaErrored = () => {
//     setCaptchaToken(null);
//     console.error("ReCAPTCHA errored");
//   };

//   return (
//     <div className="max-w-xl mx-auto">
//       <form
//         onSubmit={handleSubmit((data) => {
//           // Backup: read latest token from ref
//           const tokenFromRef = recaptchaRef.current?.getValue();
//           const finalToken = captchaToken ?? tokenFromRef ?? null;
//           console.log("🧾 reCAPTCHA token (final before submit):", finalToken);

//           if (!finalToken) {
//             alert("Please complete the reCAPTCHA.");
//             return;
//           }

//           onSubmit(data);

//           // Reset reCAPTCHA for next attempt (optional)
//           recaptchaRef.current?.reset();
//           setCaptchaToken(null);
//         })}
//         className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200"
//       >
//         <h2 className="text-xl font-bold text-gray-900 text-center mb-8">
//           Please provide your details
//         </h2>
//         <div className="space-y-4">
//           <div>
//             <label
//               htmlFor="firstName"
//               className="block text-sm font-medium text-gray-900 mb-2"
//             >
//               First Name
//             </label>
//             <input
//               id="firstName"
//               type="text"
//               {...register("firstName")}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-shadow duration-200"
//               autoComplete="given-name"
//             />
//             {errors.firstName && (
//               <p className="text-red-500 text-sm mt-1">
//                 {errors.firstName.message}
//               </p>
//             )}
//           </div>
//           <div>
//             <label
//               htmlFor="lastName"
//               className="block text-sm font-medium text-gray-900 mb-2"
//             >
//               Last Name
//             </label>
//             <input
//               id="lastName"
//               type="text"
//               {...register("lastName")}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-shadow duration-200"
//               autoComplete="family-name"
//             />
//             {errors.lastName && (
//               <p className="text-red-500 text-sm mt-1">
//                 {errors.lastName.message}
//               </p>
//             )}
//           </div>
//           <div>
//             <label
//               htmlFor="mobile"
//               className="block text-sm font-medium text-gray-900 mb-2"
//             >
//               Mobile Number
//             </label>
//             <input
//               id="mobile"
//               type="tel"
//               {...register("mobile")}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-shadow duration-200"
//               autoComplete="tel"
//             />
//             {errors.mobile && (
//               <p className="text-red-500 text-sm mt-1">
//                 {errors.mobile.message}
//               </p>
//             )}
//           </div>
//           <div>
//             <label
//               htmlFor="email"
//               className="block text-sm font-medium text-gray-900 mb-2"
//             >
//               Email
//             </label>
//             <input
//               id="email"
//               type="email"
//               {...register("email")}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-shadow duration-200"
//               autoComplete="email"
//             />
//             {errors.email && (
//               <p className="text-red-500 text-sm mt-1">
//                 {errors.email.message}
//               </p>
//             )}
//           </div>
//           <div>
//             <label
//               htmlFor="password"
//               className="block text-sm font-medium text-gray-900 mb-2"
//             >
//               Password
//             </label>
//             <p className="text-xs text-gray-600 mb-2">
//               Set a secure password with at least 8 characters, including
//               uppercase and lowercase letters, numbers, and symbols (e.g., $, !,
//               #).
//             </p>
//             <div className="relative">
//               <input
//                 id="password"
//                 type={showPassword ? "text" : "password"}
//                 {...register("password")}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none pr-12 transition-shadow duration-200"
//                 autoComplete="new-password"
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600"
//                 aria-label={showPassword ? "Hide password" : "Show password"}
//               >
//                 {showPassword ? (
//                   <EyeOff className="w-5 h-5" />
//                 ) : (
//                   <Eye className="w-5 h-5" />
//                 )}
//               </button>
//             </div>
//             {errors.password && (
//               <p className="text-red-500 text-sm mt-1">
//                 {errors.password.message}
//               </p>
//             )}
//             <div className="mt-3">
//               <div className="flex items-center gap-2 text-xs">
//                 <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
//                   <div
//                     className={`h-full rounded transition-all duration-300 ${
//                       formData.password.length < 8
//                         ? "bg-orange-400 w-[33%]"
//                         : "bg-green-400 w-full"
//                     }`}
//                   />
//                 </div>
//                 <span className="text-gray-600">Strength</span>
//               </div>
//               <p className="text-xs text-gray-600 mt-1 flex items-center gap-1">
//                 {formData.password.length >= 8 ? (
//                   <span className="text-green-600">✓ Strong enough</span>
//                 ) : (
//                   <span className="text-orange-600">
//                     ⚠️ Use 8 characters or more for your password.
//                   </span>
//                 )}
//               </p>
//             </div>
//           </div>

//           {/* Terms + optional newsletter */}
//           <div className="bg-gray-50 rounded-lg p-4 mt-6">
//             <p className="text-xs font-semibold text-gray-900 mb-2">
//               Important information
//             </p>
//             <p className="text-xs text-gray-700 mb-3">
//               When joining AbleAI, you will be required to accept our Client
//               Terms of Use. These include the following important terms:
//             </p>
//             <div className="bg-white rounded p-3 max-h-32 overflow-y-auto text-xs text-gray-700 space-y-2">
//               <p>
//                 <strong>• Important information:</strong> Assistance conduct
//                 refers to any actions or behaviors intended to deliberately
//                 obscure, distort, mislead, or disrupt information, misleadingly
//                 present or present false information, or assault someone.
//                 Regardless of who commits improper actions, you must report them
//                 to Able.
//               </p>
//             </div>
//           </div>
//           <div className="space-y-3 mt-4">
//             <label className="flex items-start gap-3 text-xs cursor-pointer">
//               <input
//                 type="checkbox"
//                 {...register("agreeTerms")}
//                 className="mt-0 w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500"
//               />
//               <span className="text-gray-700">
//                 I agree to Mable&apos;s Client Terms of Use and Privacy
//                 Collection Notice
//               </span>
//             </label>
//             {errors.agreeTerms && (
//               <p className="text-red-500 text-sm ml-6">
//                 {errors.agreeTerms.message}
//               </p>
//             )}
//             <label className="flex items-start gap-3 text-xs cursor-pointer">
//               <input
//                 type="checkbox"
//                 {...register("agreeImportantTerms")}
//                 className="mt-0 w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500"
//               />
//               <span className="text-gray-700">
//                 I acknowledge that Mable&apos;s Client Terms of use include (but
//                 are not limited to) the important terms described above.
//               </span>
//             </label>
//             {errors.agreeImportantTerms && (
//               <p className="text-red-500 text-sm ml-6">
//                 {errors.agreeImportantTerms.message}
//               </p>
//             )}
//             <label className="flex items-start gap-3 text-xs cursor-pointer">
//               <input
//                 type="checkbox"
//                 {...register("subscribeUpdates")}
//                 className="mt-0 w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500"
//               />
//               <span className="text-gray-700">
//                 Keep me up to date about the Mable community and other offers.
//               </span>
//             </label>
//           </div>

//           {/* reCAPTCHA v2 checkbox */}
//           <div className="mt-4">
//             <ReCAPTCHA
//               ref={recaptchaRef}
//               sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}
//               onChange={handleCaptchaChange}
//               onExpired={handleCaptchaExpired}
//               onErrored={handleCaptchaErrored}
//             />
//           </div>
//         </div>

//         <div className="flex justify-between mt-6">
//           <button
//             type="button"
//             onClick={handleBack}
//             className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
//           >
//             Back
//           </button>
//           <button
//             type="submit"
//             disabled={!isValid}
//             className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             Create account
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// // Step 6: Verification (previously Step 7)
// const Step6: React.FC<InputStepProps> = ({
//   register,
//   errors,
//   formData,
//   handleSubmit,
//   onSubmit,
// }) => {
//   return (
//     <div className="max-w-md mx-auto">
//       <form
//         onSubmit={handleSubmit(onSubmit)}
//         className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 text-center"
//       >
//         <h2 className="text-lg font-bold text-gray-900 mb-2">
//           We just sent a 6-digit verification code to you on
//         </h2>
//         <p className="text-lg font-semibold text-gray-900 mb-8">
//           {formData.mobile.replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3")}
//         </p>
//         <div className="text-left">
//           <label
//             htmlFor="verificationCode"
//             className="block text-sm font-medium text-gray-900 mb-2"
//           >
//             Enter verification code
//           </label>
//           <input
//             id="verificationCode"
//             type="text"
//             {...register("verificationCode")}
//             placeholder="000000"
//             maxLength={6}
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-center text-xl font-mono tracking-widest transition-shadow duration-200"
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
//         <button
//           type="submit"
//           disabled={!!errors.verificationCode || !formData.verificationCode}
//           className="w-full mt-6 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           Verify Number
//         </button>
//       </form>
//     </div>
//   );
// };

// /* ======================
//    Root Component
//    ====================== */
// const CompleteSignupFlow = () => {
//   const [currentStep, setCurrentStep] = useState(1);
//   const [showPassword, setShowPassword] = useState(false);

//   const {
//     register,
//     handleSubmit,
//     setValue,
//     watch,
//     formState: { errors, isValid },
//     trigger,
//   } = useForm<FormData>({
//     resolver: zodResolver(formSchema),
//     mode: "onBlur",
//     defaultValues: {
//       location: "",
//       mainService: "",
//       workHours: "",
//       firstName: "",
//       lastName: "",
//       mobile: "",
//       email: "",
//       password: "",
//       verificationCode: "",
//       agreeTerms: false,
//       agreeImportantTerms: false,
//       subscribeUpdates: false,
//     },
//   });

//   const formData = watch();
//   const totalStepperSteps = 3;

//   const handleNext = useCallback(async () => {
//     const stepValidationMap: { [key: number]: Array<keyof FormData> } = {
//       1: ["location"],
//       2: ["mainService"],
//       4: ["workHours"],
//       5: [
//         "firstName",
//         "lastName",
//         "mobile",
//         "email",
//         "password",
//         "agreeTerms",
//         "agreeImportantTerms",
//       ],
//     };

//     if (stepValidationMap[currentStep]) {
//       const isValidStep = await trigger(stepValidationMap[currentStep], {
//         shouldFocus: true,
//       });
//       if (!isValidStep) return;
//     }

//     if (currentStep < 6) setCurrentStep(currentStep + 1);
//   }, [currentStep, trigger]);

//   const handleBack = useCallback(() => {
//     if (currentStep > 1) setCurrentStep(currentStep - 1);
//   }, [currentStep]);

//   const onSubmit = useCallback(
//     (data: FormData) => {
//       if (currentStep === 6) {
//         console.log("🔥 Final Form Submission Data:", data);
//         alert("✅ Account created successfully!");
//       } else {
//         setCurrentStep(6);
//       }
//     },
//     [currentStep]
//   );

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
//         <div className="mb-8">
//           <div className="mb-10 text-center">
//             <h1 className="text-3xl font-extrabold text-blue-700 tracking-wide">
//               Able AI Sign Up
//             </h1>
//             <p className="text-gray-500 mt-1">
//               Join the community in a few simple steps.
//             </p>
//           </div>
//         </div>
//         <div className="mb-12">
//           <div className="flex items-center justify-center w-full max-w-2xl mx-auto">
//             {[1, 2, 3].map((step, index) => (
//               <React.Fragment key={step}>
//                 <StepperIndicator
//                   step={step}
//                   currentStep={currentStep <= 3 ? 1 : currentStep <= 4 ? 2 : 3}
//                 />
//                 {index < totalStepperSteps - 1 && (
//                   <StepperSeparator
//                     active={
//                       currentStep <= 3
//                         ? false
//                         : currentStep <= 4
//                         ? step < 2
//                         : true
//                     }
//                   />
//                 )}
//               </React.Fragment>
//             ))}
//           </div>
//         </div>
//         <div className="animate-in fade-in duration-500">
//           {currentStep === 1 && <Step1 key={1} {...stepProps} />}
//           {currentStep === 2 && (
//             <Step2 key={2} {...stepProps} errors={errors} />
//           )}
//           {currentStep === 3 && <Step3 key={3} {...stepProps} />}
//           {currentStep === 4 && (
//             <Step4 key={4} {...stepProps} errors={errors} />
//           )}
//           {currentStep === 5 && (
//             <Step5
//               key={5}
//               {...stepProps}
//               showPassword={showPassword}
//               setShowPassword={setShowPassword}
//             />
//           )}
//           {currentStep === 6 && <Step6 key={6} {...stepProps} />}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CompleteSignupFlow;



import ProviderSignupFlow from '@/components/provider-signup-flow/ProviderSignupFlow';

export default function ProvideSupportPage() {
  return <ProviderSignupFlow />;
}