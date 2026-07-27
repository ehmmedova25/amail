"use client";

import { useRouter } from "next/navigation";
import { UserCircleIcon, ShieldIcon, BellIcon, PaletteIcon, LogoutIcon, HelpCircleIcon } from "../icons";

export type ProfileSection = "info" | "security" | "notifications" | "appearance";

const SECTIONS: { section: ProfileSection; label: string; icon: typeof UserCircleIcon }[] = [
  { section: "info", label: "Fərdi məlumatlar", icon: UserCircleIcon },
  { section: "security", label: "Təhlükəsizlik", icon: ShieldIcon },
  { section: "notifications", label: "Bildirişlər", icon: BellIcon },
  { section: "appearance", label: "Görünüş", icon: PaletteIcon },
];

type ProfileSidebarProps = {
  activeSection: ProfileSection;
  onSectionChange: (section: ProfileSection) => void;
};

export default function ProfileSidebar({ activeSection, onSectionChange }: ProfileSidebarProps) {
  const router = useRouter();

  return (
    <div className="flex h-full shrink-0 flex-col gap-6 md:w-[214px]">
      <nav className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible">
        {SECTIONS.map(({ section, label, icon: Icon }) => {
          const isActive = section === activeSection;
          return (
            <button
              key={section}
              type="button"
              onClick={() => onSectionChange(section)}
              className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-3 py-2 text-left font-poppins text-base transition-colors ${
                isActive
                  ? "border-brand-green-badge bg-brand-green-hover font-medium text-brand-green"
                  : "border-transparent bg-white text-text-secondary hover:bg-section-bg"
              }`}
            >
              <Icon className="h-6 w-6 shrink-0" />
              {label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto hidden w-[214px] flex-col gap-3 rounded-2xl bg-gradient-to-r from-[#64BB8B] to-[#4090B4] p-4 md:flex">
        <HelpCircleIcon className="text-white/40" />
        <div className="flex flex-col gap-1">
          <span className="whitespace-pre-line font-poppins text-base font-semibold text-white">
            {"Dəstəyə ehtiyacınız\nvar?"}
          </span>
          <span className="font-open-sans text-xs text-white/80">
            Bildiriş tənzimləmələri ilə bağlı sualınız varsa, yardım mərkəzinə müraciət edin.
          </span>
        </div>
        <a
          href="/dəstək"
          className="flex h-10 items-center justify-center rounded-[10px] bg-[#FDFDFD] px-5 font-poppins text-sm font-medium text-[#64BB8B]"
        >
          Yardım Mərkəzi
        </a>
      </div>

      <button
        type="button"
        onClick={() => router.push("/giris")}
        className="flex h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg border border-error px-4 font-poppins text-base text-error md:w-[214px]"
      >
        <LogoutIcon className="h-[18px] w-[18px]" />
        Çıxış et
      </button>
    </div>
  );
}
