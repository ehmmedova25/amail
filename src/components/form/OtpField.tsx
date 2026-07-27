"use client";

import { useField } from "formik";
import { ClipboardEvent, KeyboardEvent, useRef } from "react";

const LENGTH = 6;

export default function OtpField({ name }: { name: string }) {
  const [field, meta, helpers] = useField(name);
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const hasError = meta.touched && !!meta.error;
  const digits = field.value ? field.value.split("") : [];

  function setDigitAt(index: number, digit: string) {
    const next = [...Array(LENGTH)].map((_, i) => digits[i] ?? "");
    next[index] = digit;
    helpers.setValue(next.join("").replace(/\s+$/, ""));
  }

  function handleChange(index: number, value: string) {
    const digit = value.replace(/\D/g, "").slice(-1);
    setDigitAt(index, digit);
    if (digit && index < LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, LENGTH);
    helpers.setValue(pasted);
    inputsRef.current[Math.min(pasted.length, LENGTH - 1)]?.focus();
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-3" onBlur={() => helpers.setTouched(true)}>
        {[...Array(LENGTH)].map((_, i) => (
          <input
            key={i}
            ref={(el) => {
              inputsRef.current[i] = el;
            }}
            inputMode="numeric"
            maxLength={1}
            value={digits[i] ?? ""}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            className={`h-12 w-12 rounded-xl border text-center font-open-sans text-base text-text-primary focus:outline-none focus:ring-1 ${
              hasError
                ? "border-error focus:ring-error"
                : "border-border-input focus:ring-brand-green"
            }`}
          />
        ))}
      </div>
      {hasError && (
        <p className="font-open-sans text-sm text-error">{meta.error}</p>
      )}
    </div>
  );
}
