"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { Button } from "@/src/components/ui/Button";
import { useLogin } from "@/src/hooks/useAuth";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginForm() {
  const loginMutation = useLogin();

  useEffect(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormData) => {
    loginMutation.mutate(data);
  };

  return (
    <div className="_social_login_content">
      <div className="_social_login_left_logo _mar_b28">
        <img src="/logo.svg" alt="Buddy Script" className="_left_logo" />
      </div>
      <p className="_social_login_content_para _mar_b8">Welcome back</p>
      <h4 className="_social_login_content_title _titl4 _mar_b50">
        Login to your account
      </h4>

      <Button variant="google" type="button" className="_mar_b40">
        <img src="/google.svg" alt="Google" className="_google_img" />
        <span>Or sign-in with google</span>
      </Button>

      <div className="_social_login_content_bottom_txt _mar_b40">
        <span>Or</span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="_social_login_form">
        <div className="_social_login_form_input _mar_b14">
          <label className="_social_login_label _mar_b8">Email</label>
          <input
            type="email"
            className={`block w-full rounded border px-3 py-2 text-sm _social_login_input ${errors.email ? "border-red-500" : "border-gray-300"}`}
            placeholder="Enter your email"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        <div className="_social_login_form_input _mar_b14">
          <label className="_social_login_label _mar_b8">Password</label>
          <input
            type="password"
            className={`block w-full rounded border px-3 py-2 text-sm _social_login_input ${errors.password ? "border-red-500" : "border-gray-300"}`}
            placeholder="Enter your password"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between _mar_b14">
          <div className="flex items-center gap-2 _social_login_form_check">
            <input
              className="h-4 w-4 _social_login_form_check_input"
              type="radio"
              id="remember"
              defaultChecked
            />
            <label
              className="_social_login_form_check_label"
              htmlFor="remember"
            >
              Remember me
            </label>
          </div>
          <p className="_social_login_form_left_para">Forgot password?</p>
        </div>

        {loginMutation.isError && (
          <p className="text-red-500 text-sm text-center _mar_b14">
            {(loginMutation.error as Error)?.message || "Login failed"}
          </p>
        )}

        <div className="_social_login_form_btn _mar_t40 _mar_b60">
          <Button type="submit" loading={loginMutation.isPending}>
            Login now
          </Button>
        </div>
      </form>

      <div className="_social_login_bottom_txt">
        <p className="_social_login_bottom_txt_para">
          Don&apos;t have an account?{" "}
          <Link href="/register">Create New Account</Link>
        </p>
      </div>
    </div>
  );
}
