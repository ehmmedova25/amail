"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type PasswordResetContextValue = {
  phone: string;
  resetToken: string;
  setPhone: (phone: string) => void;
  setResetToken: (token: string) => void;
  reset: () => void;
};

const PasswordResetContext = createContext<PasswordResetContextValue | null>(null);

export function PasswordResetProvider({ children }: { children: ReactNode }) {
  const [phone, setPhone] = useState("");
  const [resetToken, setResetToken] = useState("");

  return (
    <PasswordResetContext.Provider
      value={{
        phone,
        resetToken,
        setPhone,
        setResetToken,
        reset: () => {
          setPhone("");
          setResetToken("");
        },
      }}
    >
      {children}
    </PasswordResetContext.Provider>
  );
}

export function usePasswordReset() {
  const ctx = useContext(PasswordResetContext);
  if (!ctx) {
    throw new Error("usePasswordReset must be used within PasswordResetProvider");
  }
  return ctx;
}
