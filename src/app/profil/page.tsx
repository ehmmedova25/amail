"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import NavbarAfterLogin from "@/components/NavbarAfterLogin";
import Footer from "@/components/Footer";
import ProfileSidebar, { type ProfileSection } from "@/components/profile/ProfileSidebar";
import PersonalInfoCard from "@/components/profile/PersonalInfoCard";
import NotificationsCard from "@/components/profile/NotificationsCard";
import SecurityDevicesCard from "@/components/profile/SecurityDevicesCard";
import AppearanceCard from "@/components/profile/AppearanceCard";

export default function ProfilPage() {
  const [activeSection, setActiveSection] = useState<ProfileSection>("info");
  const infoRef = useRef<HTMLDivElement>(null);
  const securityRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const appearanceRef = useRef<HTMLDivElement>(null);

  const sectionRefs: Record<ProfileSection, React.RefObject<HTMLDivElement | null>> = {
    info: infoRef,
    security: securityRef,
    notifications: notificationsRef,
    appearance: appearanceRef,
  };

  function handleSectionChange(section: ProfileSection) {
    setActiveSection(section);
    sectionRefs[section].current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <NavbarAfterLogin />

      <main className="relative flex w-full flex-1 flex-col overflow-hidden border-t border-[rgba(239,239,239,0.36)] md:flex-row">
        <div className="pointer-events-none absolute inset-0">
          <Image src="/images/profil-bg-new.png" alt="" fill priority className="object-cover object-top" />
        </div>

        <div className="relative border-[rgba(239,239,239,0.36)] bg-white p-4 sm:p-5 md:shrink-0 md:border-r">
          <ProfileSidebar activeSection={activeSection} onSectionChange={handleSectionChange} />
        </div>

        <div className="relative flex flex-1 flex-col gap-5 p-4 sm:p-5">
          <div ref={infoRef}>
            <PersonalInfoCard />
          </div>

          <div className="flex flex-col gap-5 lg:flex-row">
            <div ref={notificationsRef} className="flex flex-1">
              <NotificationsCard />
            </div>
            <div ref={securityRef} className="flex flex-1">
              <SecurityDevicesCard />
            </div>
          </div>

          <div ref={appearanceRef}>
            <AppearanceCard />
          </div>
        </div>
      </main>

      <Footer variant="auth" />
    </div>
  );
}
