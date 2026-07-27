"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type RegistrationData = {
  firstName: string;
  lastName: string;
  dobDay: string;
  dobMonth: string;
  dobYear: string;
  gender: string;
  username: string;
  password: string;
  confirmPassword: string;
  phone: string;
};

const EMPTY_DATA: RegistrationData = {
  firstName: "",
  lastName: "",
  dobDay: "",
  dobMonth: "",
  dobYear: "",
  gender: "",
  username: "",
  password: "",
  confirmPassword: "",
  phone: "",
};

type RegistrationContextValue = {
  data: RegistrationData;
  updateData: (partial: Partial<RegistrationData>) => void;
  reset: () => void;
};

const RegistrationContext = createContext<RegistrationContextValue | null>(null);

// In-memory only (no sessionStorage): data survives navigation between
// registration steps because this provider lives in the /qeydiyyat layout,
// which stays mounted across those client-side route changes. A real tab
// close/reopen or a full page refresh naturally clears it.
export function RegistrationProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<RegistrationData>(EMPTY_DATA);

  function updateData(partial: Partial<RegistrationData>) {
    setData((prev) => ({ ...prev, ...partial }));
  }

  function reset() {
    setData(EMPTY_DATA);
  }

  return (
    <RegistrationContext.Provider value={{ data, updateData, reset }}>
      {children}
    </RegistrationContext.Provider>
  );
}

export function useRegistration() {
  const ctx = useContext(RegistrationContext);
  if (!ctx) {
    throw new Error("useRegistration must be used within RegistrationProvider");
  }
  return ctx;
}
