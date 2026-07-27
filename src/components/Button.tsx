import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "filled" | "outline" | "outline-gray";
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
};

export default function Button({
  variant = "filled",
  leftIcon,
  rightIcon,
  fullWidth,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex h-12 items-center justify-center gap-2 rounded-[10px] px-5 py-3.5 text-base font-medium font-poppins transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";
  const styles =
    variant === "filled"
      ? "bg-brand-green-accent text-white hover:bg-[#4fa87a]"
      : variant === "outline-gray"
      ? "bg-white text-text-muted border border-text-muted hover:bg-section-bg"
      : "bg-white text-brand-green-accent border border-brand-green-accent hover:bg-brand-green-hover";

  return (
    <button
      className={`${base} ${styles} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
