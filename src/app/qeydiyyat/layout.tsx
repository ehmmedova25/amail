import { ReactNode } from "react";
import AuthPageShell from "@/components/AuthPageShell";
import { RegistrationProvider } from "@/lib/registration/RegistrationContext";

export default function QeydiyyatLayout({ children }: { children: ReactNode }) {
  return (
    <RegistrationProvider>
      <AuthPageShell>{children}</AuthPageShell>
    </RegistrationProvider>
  );
}
