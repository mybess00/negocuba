import { OTPForm } from "../components/OTPForm";

export default function LoginOTP() {
  return (
    <div className="min-h-[70vh] flex flex-col justify-center py-10 md:py-16 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-2xl h-100 bg-orange-300/30 blur-[100px] rounded-full mix-blend-multiply opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-linear-to-t from-stone-900/5 to-transparent md:hidden"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 w-full">
        <OTPForm />
      </div>
    </div>
  );
}
