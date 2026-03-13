import { LoginForm } from "../components/LoginForm";

export default function Login() {
  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col justify-end md:justify-center relative overflow-hidden">
      {/* Mobile background gradient elements to match the requested design aesthetic */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[400px] bg-orange-300/30 blur-[100px] rounded-full mix-blend-multiply opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-stone-900/5 to-transparent md:hidden"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 w-full">
        <LoginForm />
      </div>
    </div>
  );
}
