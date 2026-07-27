"use client";

import { SelectHTMLAttributes } from "react";
import { useField } from "formik";
import { ChevronDownIcon } from "../icons";

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  name: string;
  label?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
};

export default function SelectField({
  name,
  label,
  options,
  placeholder,
  className = "",
  ...props
}: SelectFieldProps) {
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
      <div className="relative">
        <select
          id={name}
          {...field}
          {...props}
          className={`h-[52px] w-full appearance-none rounded-xl border bg-white px-4 pr-10 font-open-sans text-base text-text-primary focus:outline-none focus:ring-1 ${
            hasError
              ? "border-error focus:ring-error"
              : "border-border-input focus:ring-brand-green"
          } ${className}`}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-text-primary" />
      </div>
      {hasError && (
        <p className="font-open-sans text-sm text-error">{meta.error}</p>
      )}
    </div>
  );
}
