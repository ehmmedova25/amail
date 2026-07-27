"use client";

import { useField } from "formik";
import { CheckIcon } from "../icons";

export default function Checkbox({
  name,
  label,
}: {
  name: string;
  label: string;
}) {
  const [field, , helpers] = useField({ name, type: "checkbox" });

  return (
    <label className="flex cursor-pointer items-center gap-2">
      <span
        onClick={() => helpers.setValue(!field.checked)}
        className={`flex h-4 w-4 items-center justify-center rounded border ${
          field.checked
            ? "border-brand-green-accent bg-brand-green-accent text-white"
            : "border-text-muted bg-white"
        }`}
      >
        {field.checked && <CheckIcon />}
      </span>
      <input type="checkbox" className="hidden" {...field} />
      <span className="font-open-sans text-xs font-semibold text-text-muted">
        {label}
      </span>
    </label>
  );
}
