"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/src/stores/authStore";

export default function Home() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const _hydrated = useAuthStore((s) => s._hydrated);

  useEffect(() => {
    if (!_hydrated) return;
    if (isAuthenticated) {
      router.push("/feed");
    } else {
      router.push("/login");
    }
  }, [_hydrated, isAuthenticated, router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div style={{height:"2rem",width:"2rem",border:"2px solid #377DFF",borderTopColor:"transparent",borderRadius:"50%",animation:"spin 1s linear infinite"}} />
    </div>
  );
}
