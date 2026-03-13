import type { LoginEmailOTP, ValidationOTP } from "../types/auth";

const API_URL = import.meta.env.DEV ? "/api" : "/api";

export const loginEmailOTP = async (
  email: string,
): Promise<LoginEmailOTP | null> => {
  const response = await fetch(`${API_URL}/capyloginotp/`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({ email }),
  });

  if (!response.ok) {
    throw new Error(`Error sending OTP: ${response.status}`);
  }

  return response.json() as Promise<LoginEmailOTP>;
};

export const verifyEmailOTP = async (
  email: string,
  otp: string,
): Promise<ValidationOTP | null> => {
  const response = await fetch(`${API_URL}/capyverifyotp/`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({ email, otp }),
  });

  if (!response.ok) {
    throw new Error(`Error verifying OTP: ${response.status}`);
  }

  return response.json() as Promise<ValidationOTP>;
};
