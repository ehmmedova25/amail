import { apiRequest } from "./client";
import { mockEnabled, mockDelay } from "./mock";
import { MOCK_USER } from "./mock/data";

// NOTE: Endpoint paths below are placeholders. Once the Swagger spec is
// shared, update the path strings only — the function signatures/call
// sites elsewhere in the app do not need to change.

export type LoginPayload = {
  username: string;
  password: string;
  rememberMe: boolean;
};

export type LoginResponse = {
  accessToken: string;
  refreshToken?: string;
};

export function login(payload: LoginPayload) {
  return apiRequest<LoginResponse>("/auth/login", {
    method: "POST",
    body: payload,
  });
}

export type RegisterPayload = {
  firstName: string;
  lastName: string;
  birthDate: string; // ISO date, e.g. 2001-01-31
  gender: string;
  username: string;
  password: string;
  phone: string;
};

export type RegisterOtpVerifyPayload = RegisterPayload & {
  code: string;
};

export function sendRegisterOtp(phone: string) {
  return apiRequest<{ expiresInSeconds: number }>("/auth/register/send-otp", {
    method: "POST",
    body: { phone },
  });
}

export function verifyRegisterOtp(payload: RegisterOtpVerifyPayload) {
  return apiRequest<LoginResponse>("/auth/register/verify-otp", {
    method: "POST",
    body: payload,
  });
}

export function checkUsernameAvailability(username: string) {
  return apiRequest<{ available: boolean }>(
    `/auth/register/check-username?username=${encodeURIComponent(username)}`
  );
}

export function sendPasswordResetOtp(phone: string) {
  return apiRequest<{ expiresInSeconds: number }>(
    "/auth/password/send-otp",
    { method: "POST", body: { phone } }
  );
}

export function verifyPasswordResetOtp(phone: string, code: string) {
  return apiRequest<{ resetToken: string }>("/auth/password/verify-otp", {
    method: "POST",
    body: { phone, code },
  });
}

export function resetPassword(resetToken: string, newPassword: string) {
  return apiRequest<{ success: boolean }>("/auth/password/reset", {
    method: "POST",
    body: { resetToken, newPassword },
  });
}

export type CurrentUser = {
  firstName: string;
  lastName: string;
  email: string; // e.g. leyla.memmedova21@amail.az
  username: string; // e.g. leyla.memmedova21 (local part of email)
  phone: string;
  birthDate: string; // ISO date, e.g. 2002-02-02
  avatarUrl: string | null;
};

export function getCurrentUser() {
  if (mockEnabled()) return mockDelay(MOCK_USER);
  return apiRequest<CurrentUser>("/auth/me");
}

export function updateCurrentUser(
  payload: Partial<Pick<CurrentUser, "firstName" | "lastName" | "phone" | "birthDate">>
) {
  if (mockEnabled()) return mockDelay({ ...MOCK_USER, ...payload });
  return apiRequest<CurrentUser>("/auth/me", {
    method: "PATCH",
    body: payload,
  });
}

export function uploadAvatar(file: File) {
  if (mockEnabled()) return mockDelay({ avatarUrl: URL.createObjectURL(file) });
  const formData = new FormData();
  formData.append("avatar", file);
  return apiRequest<{ avatarUrl: string }>("/auth/me/avatar", {
    method: "POST",
    body: formData,
  });
}
