"use client";

import clsx from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export default function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-md font-medium transition duration-150 ease-in-out focus:outline-none";

  const variants = {
    primary:
      "bg-brand-yellow text-brand-black hover:brightness-95 active:brightness-90",
    secondary:
      "bg-gray-100 text-[--color-brand-black] hover:bg-gray-200 active:bg-gray-300",
    ghost:
      "bg-transparent text-gray-600 hover:bg-gray-100 active:bg-gray-200",
    danger:
      "bg-red-500 text-white hover:bg-red-600 active:bg-red-700",
    outline:
      "border border-gray-300 bg-white text-brand-black hover:bg-gray-50 active:bg-gray-100",
  };

  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-9 px-4 text-sm",
    lg: "h-10 px-5 text-base",
  };

  return (
    <button
      {...props}
      className={clsx(
        base,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className
      )}
    >
      {children}
    </button>
  );
}
