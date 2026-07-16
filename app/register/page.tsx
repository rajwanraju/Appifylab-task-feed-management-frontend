"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { RegisterForm } from "@/src/components/auth/RegisterForm";
import { useAuthStore } from "@/src/stores/authStore";

export default function RegisterPage() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const _hydrated = useAuthStore((s) => s._hydrated);

  useEffect(() => {
    if (!_hydrated) return;
    if (isAuthenticated) {
      router.push("/feed");
    }
  }, [_hydrated, isAuthenticated, router]);

  return (
    <section className="_social_registration_wrapper _layout_main_wrapper">
      <div className="_shape_one">
        <img src="/shape1.svg" alt="" className="_shape_img" />
        <img src="/dark_shape.svg" alt="" className="_dark_shape" />
      </div>
      <div className="_shape_two">
        <img src="/shape2.svg" alt="" className="_shape_img" />
        <img src="/dark_shape1.svg" alt="" className="_dark_shape _dark_shape_opacity" />
      </div>
      <div className="_shape_three">
        <img src="/shape3.svg" alt="" className="_shape_img" />
        <img src="/dark_shape2.svg" alt="" className="_dark_shape _dark_shape_opacity" />
      </div>
      <div className="_social_registration_wrap">
        <div className="mx-auto px-3" style={{maxWidth:"1200px"}}>
          <div className="flex items-center flex-wrap -mx-3">
            <div className="lg:w-2/3 xl:w-2/3 px-3 hidden lg:block">
              <div className="_social_registration_right">
                <div className="_social_registration_right_image">
                  <img src="/registration.png" alt="Registration" />
                </div>
                <div className="_social_registration_right_image_dark">
                  <img src="/registration1.png" alt="Registration" />
                </div>
              </div>
            </div>
            <div className="lg:w-1/3 xl:w-1/3 px-3">
              <RegisterForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
