"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "google" | "icon";
  loading?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  loading,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "flex items-center justify-center gap-2 font-medium";

  const variants = {
    primary: "w-full text-white text-sm font-bold",
    google: "w-full border bg-white text-sm font-medium",
    icon: "p-2 rounded-full text-gray-500",
  };

  const variantStyle: React.CSSProperties | undefined =
    variant === "primary"
      ? { borderRadius: "10px", backgroundColor: "#377DFF", paddingTop: "17px", paddingBottom: "17px" }
      : variant === "google"
      ? { borderRadius: "10px", borderColor: "#E8E8E8", color: "#666", paddingTop: "17px", paddingBottom: "17px" }
      : undefined;

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      disabled={loading || props.disabled}
      style={variantStyle}
      {...props}
    >
      {loading && (
        <svg
          style={{ animation: "spin 1s linear infinite", height: "1rem", width: "1rem" }}
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            style={{ opacity: 0.25 }}
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            style={{ opacity: 0.75 }}
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
