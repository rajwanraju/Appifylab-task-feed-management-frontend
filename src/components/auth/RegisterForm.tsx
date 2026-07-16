"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { Button } from "@/src/components/ui/Button";
import { useRegister } from "@/src/hooks/useAuth";

const registerSchema = z
  .object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Please enter a valid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
    agreeTerms: z.boolean().refine((val) => val === true, {
      message: "You must agree to terms & conditions",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const registerMutation = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      agreeTerms: false,
    },
  });

  const onSubmit = (data: RegisterFormData) => {
    registerMutation.mutate({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      password: data.password,
    });
  };

  return (
    <div className="_social_registration_content">
      <div className="_social_registration_right_logo _mar_b28">
        <img src="/logo.svg" alt="Buddy Script" className="_right_logo" />
      </div>
      <p className="_social_registration_content_para _mar_b8">
        Get Started Now
      </p>
      <h4 className="_social_registration_content_title _titl4 _mar_b50">
        Registration
      </h4>

      <Button variant="google" type="button" className="_mar_b40">
        <img src="/google.svg" alt="Google" className="_google_img" />
        <span>Register with google</span>
      </Button>

      <div className="_social_registration_content_bottom_txt _mar_b40">
        <span>Or</span>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="_social_registration_form"
      >
        <div className="grid grid-cols-2 gap-3">
          <div className="_social_registration_form_input _mar_b14">
            <label className="_social_registration_label _mar_b8">
              First Name
            </label>
            <input
              type="text"
              className={`block w-full rounded border px-3 py-2 text-sm _social_registration_input ${errors.firstName ? "border-red-500" : "border-gray-300"}`}
              placeholder="First name"
              {...register("firstName")}
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.firstName.message}
              </p>
            )}
          </div>
          <div className="_social_registration_form_input _mar_b14">
            <label className="_social_registration_label _mar_b8">
              Last Name
            </label>
            <input
              type="text"
              className={`block w-full rounded border px-3 py-2 text-sm _social_registration_input ${errors.lastName ? "border-red-500" : "border-gray-300"}`}
              placeholder="Last name"
              {...register("lastName")}
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.lastName.message}
              </p>
            )}
          </div>
        </div>

        <div className="_social_registration_form_input _mar_b14">
          <label className="_social_registration_label _mar_b8">Email</label>
          <input
            type="email"
            className={`block w-full rounded border px-3 py-2 text-sm _social_registration_input ${errors.email ? "border-red-500" : "border-gray-300"}`}
            placeholder="Enter your email"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="_social_registration_form_input _mar_b14">
          <label className="_social_registration_label _mar_b8">Password</label>
          <input
            type="password"
            className={`block w-full rounded border px-3 py-2 text-sm _social_registration_input ${errors.password ? "border-red-500" : "border-gray-300"}`}
            placeholder="Enter your password"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <div className="_social_registration_form_input _mar_b14">
          <label className="_social_registration_label _mar_b8">
            Repeat Password
          </label>
          <input
            type="password"
            className={`block w-full rounded border px-3 py-2 text-sm _social_registration_input ${errors.confirmPassword ? "border-red-500" : "border-gray-300"}`}
            placeholder="Repeat your password"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm mt-1">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 _social_registration_form_check">
          <input
            className="h-4 w-4 _social_registration_form_check_input"
            type="checkbox"
            id="agreeTerms"
            {...register("agreeTerms")}
          />
          <label
            className="_social_registration_form_check_label"
            htmlFor="agreeTerms"
          >
            I agree to terms &amp; conditions
          </label>
        </div>
        {errors.agreeTerms && (
          <p className="text-red-500 text-sm mt-1">
            {errors.agreeTerms.message}
          </p>
        )}

        {registerMutation.isError && (
          <p className="text-red-500 text-sm text-center _mar_b14">
            {(registerMutation.error as Error)?.message ||
              "Registration failed"}
          </p>
        )}

        <div className="_social_registration_form_btn _mar_t40 _mar_b60">
          <Button type="submit" loading={registerMutation.isPending}>
            Register
          </Button>
        </div>
      </form>

      <div className="_social_registration_bottom_txt">
        <p className="_social_registration_bottom_txt_para">
          Already have an account?{" "}
          <Link href="/login">Login Now</Link>
        </p>
      </div>
    </div>
  );
}
