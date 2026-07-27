"use client";

import { InputHTMLAttributes } from "react";
import { useField } from "formik";

type UsernameFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label?: string;
};

export default function UsernameField({
  name,
  label,
  className = "",
  ...props
}: UsernameFieldProps) {
  const [field, meta] = useField(name);
  const hasError = meta.touched && !!meta.error;

  return (
    <div className="flex w-full flex-col gap-2">
      {label && (
        <label
          htmlFor={name}
          className="font-poppins text-base font-medium text-text-primary"
        >
          {label}
        </label>
      )}
      <div className="flex h-[52px] w-full overflow-hidden rounded-xl border border-border-input focus-within:ring-1 focus-within:ring-brand-green">
        <input
          id={name}
          {...field}
          {...props}
          className={`h-full flex-1 min-w-0 px-4 font-open-sans text-base text-text-primary placeholder:text-text-muted focus:outline-none ${className}`}
        />
        <span className="flex shrink-0 items-center justify-center bg-brand-green-badge px-4 font-open-sans text-base font-semibold text-brand-green-accent">
          @amail.az
        </span>
      </div>
      {hasError && (
        <p className="font-open-sans text-sm text-error">{meta.error}</p>
      )}
    </div>
  );
}
