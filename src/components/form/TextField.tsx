"use client";

import { InputHTMLAttributes } from "react";
import { useField } from "formik";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label?: string;
};

export default function TextField({ name, label, className = "", ...props }: TextFieldProps) {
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
      <input
        id={name}
        {...field}
        {...props}
        className={`h-[52px] w-full rounded-xl border px-4 font-open-sans text-base text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 ${
          hasError
            ? "border-error focus:ring-error"
            : "border-border-input focus:ring-brand-green"
        } ${className}`}
      />
      {hasError && (
        <p className="font-open-sans text-sm text-error">{meta.error}</p>
      )}
    </div>
  );
}
