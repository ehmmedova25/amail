import { ReactNode } from "react";

type AuthCardProps = {
  title: string;
  description: ReactNode;
  children: ReactNode;
  maxWidth?: number;
  /** Current step out of totalSteps, for the registration flow's progress
   * bar (e.g. step=2, totalSteps=6). Omit for a plain solid-green strip
   * (login, forgot-password). */
  step?: number;
  totalSteps?: number;
  /** Renders the title/description beside the fields (405px + 417px,
   * 56px gap) instead of stacked above them. Matches Figma's layout for
   * the "Ad, Soyad" step specifically. */
  sideBySide?: boolean;
  /** Tighter padding/gaps and no min-height — for forms that don't need
   * the full registration-card footprint and should never need to
   * scroll to be seen in full. */
  compact?: boolean;
};

export default function AuthCard({
  title,
  description,
  children,
  maxWidth = 942,
  step,
  totalSteps = 6,
  sideBySide = false,
  compact = false,
}: AuthCardProps) {
  const progress = step ? Math.min(step / totalSteps, 1) : 1;

  return (
    <div
      className="mx-auto w-full overflow-hidden rounded-2xl bg-white shadow-[0px_8px_32px_0px_rgba(20,40,30,0.18)]"
      style={{ maxWidth }}
    >
      {/* 9px progress strip peeks out above the white panel, matching
          Figma's 942-wide green/gray split that grows as the user
          advances through the registration steps (942x330 split
          rect, then a white panel starting at y=9 covering the rest). */}
      <div className="flex h-[9px] w-full">
        {step ? (
          <>
            <div
              className="bg-gradient-to-r from-[#64BB8B] to-[#4090B4]"
              style={{ width: `${progress * 100}%` }}
            />
            <div className="flex-1 bg-panel-bg" />
          </>
        ) : (
          <div className="w-full bg-gradient-to-r from-[#64BB8B] to-[#4090B4]" />
        )}
      </div>
      <div
        className={`relative overflow-hidden bg-white ${compact ? "p-5" : "min-h-[356px] p-8"}`}
      >
        <div
          className={`relative flex flex-wrap ${compact ? "gap-4" : "gap-7"} ${
            sideBySide ? "items-start sm:flex-nowrap sm:gap-14" : "flex-col items-end"
          }`}
        >
          <div className={sideBySide ? "w-full sm:w-[405px] sm:shrink-0" : "w-full"}>
            <h1 className="font-poppins text-[28px] font-semibold text-text-primary">
              {title}
            </h1>
            <p className="mt-2 font-open-sans text-base text-text-muted">
              {description}
            </p>
          </div>
          <div className={sideBySide ? "w-full sm:w-[417px]" : "w-full"}>{children}</div>
        </div>
      </div>
    </div>
  );
}
