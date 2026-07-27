"use client";

import { InputHTMLAttributes, useState } from "react";
import { useField } from "formik";
import { EyeIcon, EyeOffIcon } from "../icons";

type PasswordFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label?: string;
};

export default function PasswordField({
  name,
  label,
  className = "",
  ...props
}: PasswordFieldProps) {
  const [field, meta] = useField(name);
  const [visible, setVisible] = useState(false);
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
      <div className="relative">
        <input
          id={name}
          type={visible ? "text" : "password"}
          {...field}
          {...props}
          className={`h-[52px] w-full rounded-xl border px-4 pr-12 font-open-sans text-base text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 ${
            hasError
              ? "border-error focus:ring-error"
              : "border-border-input focus:ring-brand-green"
          } ${className}`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-green"
          aria-label={visible ? "Şifrəni gizlət" : "Şifrəni göstər"}
        >
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>
      {hasError && (
        <p className="font-open-sans text-sm text-error">{meta.error}</p>
      )}
    </div>
  );
}
