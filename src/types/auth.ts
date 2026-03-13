export interface LoginEmailOTP {
  message: string;
  OTP: string;
  email: string;
}
export interface ValidationOTP {
  refresh: string;
  access: string;
  expires_in: number;
  user: UserDetails;
}
export interface UserDetails {
  id: number;
  email: string;
  is_staff: boolean;
}
