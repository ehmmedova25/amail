export function mockEnabled() {
  return process.env.NEXT_PUBLIC_USE_MOCK_DATA === "true";
}

export function mockDelay<T>(value: T, ms = 300): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
