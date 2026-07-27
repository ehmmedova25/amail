import { ReactNode } from "react";
import AuthPageShell from "@/components/AuthPageShell";
import { PasswordResetProvider } from "@/lib/registration/PasswordResetContext";

export default function SifreBerpaLayout({ children }: { children: ReactNode }) {
  return (
    <PasswordResetProvider>
      <AuthPageShell>{children}</AuthPageShell>
    </PasswordResetProvider>
  );
}
