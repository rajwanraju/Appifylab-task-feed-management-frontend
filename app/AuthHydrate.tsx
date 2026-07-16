"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/src/stores/authStore";

export function AuthHydrate() {
  const hydrate = useAuthStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return null;
}
