import { useState } from "react";
import { loginEmailOTP } from "../helper/auth";
import notify from "../lib/notify";
import React from "react";
import { Icon } from "@iconify/react";
import { EMAIL_LOGIN_OTP_KEY } from "../utils/const";
import { useNavigate } from "react-router-dom";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [isLoading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateEmail = (email: string) => {
    const re =
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      notify.error("Invalid email address", {
        description: "Please enter a valid email address",
      });
      return;
    }
    setLoading(true);
    try {
      await loginEmailOTP(email);
      localStorage.setItem(EMAIL_LOGIN_OTP_KEY, email);
      notify.success("OTP sent!", {
        description: "Check your email for the one-time password",
      });
      setTimeout(() => navigate("/user/login/otp"), 1000);
    } catch (error) {
      notify.error("Failed to send OTP", {
        description:
          "An error occurred while sending the OTP. Please try again.",
      });
    } finally {
      setLoading(false);
    }
    console.log("Login with email:", email);
  };

  return (
    <div className="w-full max-w-md mx-auto relative z-10 py-8 px-4 md:px-0">
      <div className="bg-white/70 backdrop-blur-md border border-white/60 p-6 md:p-12 shadow-xl rounded-[2rem]">
        <div className="text-center mb-8">
          <a href="/" title="Negocuba Home">
            <img
              src="/negocuba-logo-web.svg"
              alt="Negocuba Logo"
              className="mx-auto mb-4 w-3/4 sm:w-1/2"
            />
          </a>
          <span className="inline-block bg-amber-200/50 text-amber-900 font-semibold px-4 py-1.5 rounded-full text-sm mb-4">
            Welcome Back
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-stone-800 tracking-tight font-display">
            Log in to your account
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-stone-700"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 md:py-4 rounded-xl md:rounded-2xl border border-stone-300 focus:ring-2 focus:ring-orange-400 focus:border-orange-400 bg-white/50 outline-none transition-all placeholder:text-stone-400"
              placeholder="name@example.com"
              required
            />
          </div>

          <button
            type="submit"
            className="button-primary flex flex-row justify-center gap-1.5"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                Espere
                <Icon
                  icon="eos-icons:three-dots-loading"
                  width="24"
                  height="24"
                />
              </>
            ) : (
              "Iniciar sesión"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
