"use client";

type ToggleProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
};

export default function Toggle({ checked, onChange, label }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`flex h-[23px] w-[46px] shrink-0 items-center rounded-full p-0.5 transition-colors ${
        checked ? "bg-brand-green justify-end" : "bg-[#D9D9D9] justify-start"
      }`}
    >
      <span className="h-[17px] w-[17px] rounded-full bg-white" />
    </button>
  );
}
