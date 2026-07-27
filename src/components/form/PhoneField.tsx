"use client";

import { InputHTMLAttributes } from "react";
import { useField } from "formik";
import { AzFlagIcon } from "../icons";

type PhoneFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> & {
  name: string;
  label?: string;
};

function formatAzPhone(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 9);
  const parts = [
    digits.slice(0, 2),
    digits.slice(2, 5),
    digits.slice(5, 7),
    digits.slice(7, 9),
  ].filter(Boolean);
  return parts.join(" ");
}

export default function PhoneField({
  name,
  label,
  className = "",
  ...props
}: PhoneFieldProps) {
  const [field, meta, helpers] = useField(name);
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
        <span className="flex shrink-0 items-center gap-2 bg-brand-green-badge px-4 font-open-sans text-base font-semibold text-brand-green">
          <AzFlagIcon /> +994
        </span>
        <input
          id={name}
          inputMode="numeric"
          placeholder={label ?? "Telefon nömrəsi"}
          {...props}
          value={field.value}
          onBlur={field.onBlur}
          onChange={(e) => helpers.setValue(formatAzPhone(e.target.value))}
          className={`h-full flex-1 min-w-0 px-4 font-open-sans text-base text-text-primary placeholder:text-text-muted focus:outline-none ${className}`}
        />
      </div>
      {hasError && (
        <p className="font-open-sans text-sm text-error">{meta.error}</p>
      )}
    </div>
  );
}
