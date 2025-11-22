"use client";
import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { useLoginMutation } from "@/redux/api/auth/authApi";
import { useLazyGetMeQuery } from "@/redux/api/getMe/getMeApi";
import { setTokens, setUser } from "@/redux/features/user/authSlice";
import { useAppDispatch } from "@/redux/hook";
import { ILoginPayload } from "@/types/global";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const [login, { isLoading: isLoginLoading }] = useLoginMutation();
  const [triggerGetMe] = useLazyGetMeQuery();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const result = await login(data as ILoginPayload).unwrap();

      const accessToken = result?.data?.accessToken;
      if (!result?.success || !accessToken) {
        console.error("Unexpected login response:", result);
        toast.error("Something went wrong. Please try again.");
        return;
      }

      dispatch(setTokens({ accessToken }));

      const profile = await triggerGetMe().unwrap();
      console.log(profile);
      // Save user in store
      dispatch(setUser(profile.data ?? null));

      // Navigate & toast
      toast.success("Login successful");
      router.replace("/");
    } catch (err) {
      console.log(err);
      toast.error("Login failed!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {/* parent */}
      <div className="grid max-w-lg mx-auto mt-10 md:mt-20">
        {/* top header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold mb-2 text-blue-700">
            Welcome to AbleAI
          </h1>
          <p className="text-base">
            Please enter your email and password below!
          </p>
        </div>
        {/* form */}
        <div className="w-full ">
          <div className="bg-white rounded-2xl shadow-custom p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-black mb-2"
                >
                  Email:
                </label>
                <div className="relative">
                  <div className="relative border border-black rounded-md">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                      id="email"
                      type="email"
                      {...register("email")}
                      placeholder="Enter your email address"
                      className="pl-10 h-12 bg-inputBg focus:ring-[1.5px] focus:ring-primary border-none"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500 absolute">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-black mb-2"
                >
                  Password:
                </label>
                <div className="relative border border-black rounded-md">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    {...register("password")}
                    placeholder="Enter your password"
                    className="pl-10 h-12 bg-inputBg focus:ring-[1.5px] focus:ring-primary border-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 hover:cursor-pointer transition-colors duration-200"
                  >
                    {showPassword ? (
                      <Eye className="h-5 w-5" />
                    ) : (
                      <EyeOff className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-red-500 absolute">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between mt-7">
                <Link
                  href="/forgot-password"
                  className="underline text-sm text-blue-700 font-semibold"
                >
                  Forgot your Password?
                </Link>
              </div>

              {/* Submit Button */}
              <div className="animate-fade-in-delay-5">
                <Button
                  type="submit"
                  disabled={isSubmitting || isLoginLoading}
                  className="w-full h-12 bg-blue-700 hover:bg-blue-800 text-white font-medium rounded-lg hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                >
                  {isSubmitting ||
                    (isLoginLoading && (
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
                    ))}
                  <div className="flex items-center justify-center gap-2">
                    {isSubmitting ||
                      (isLoginLoading && (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ))}
                    {isSubmitting || isLoginLoading ? (
                      <div className="flex items-center justify-center space-x-2 py-6">
                        <div className="animate-spin h-4 w-4 border-2 border-gray-300 border-t-gray-600 rounded-full"></div>
                        <span>Logging in...</span>
                      </div>
                    ) : (
                      "Log In"
                    )}
                  </div>
                </Button>
              </div>
            </form>
            {/* route change button (signup / login) */}
            <div className="mt-6 flex items-center justify-center">
              <div className="">
                <span>Don&lsquo;t have an account?</span>{" "}
                <Link
                  href="/"
                  className="underline text-sm text-blue-700 font-semibold"
                >
                  Sign up here
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
