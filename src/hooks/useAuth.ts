"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { authService } from "@/src/services/auth.service";
import { useAuthStore } from "@/src/stores/authStore";
import type { LoginInput, RegisterInput } from "@/src/types";

export function useLogin() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: (data: LoginInput) => authService.login(data),
    onSuccess: (response) => {
      setAuth(response.user, response.token);
      router.push("/feed");
    },
    onError: (error) => {
      console.error("Login error details:", JSON.stringify(error, null, 2));
      console.log("full error object:", error);
    },
  });
}

export function useRegister() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: (data: RegisterInput) => authService.register(data),
    onSuccess: (response) => {
      setAuth(response.user, response.token);
      router.push("/feed");
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const logout = useAuthStore((s) => s.logout);

  return () => {
    logout();
    router.push("/login");
  };
}
