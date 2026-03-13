import { useRef, useState, useCallback } from "react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { verifyEmailOTP } from "../helper/auth";
import notify from "../lib/notify";
import { EMAIL_LOGIN_OTP_KEY } from "../utils/const";

const OTP_LENGTH = 6;

export default function LoginOTP() {
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [isLoading, setLoading] = useState(false);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();

  const email = localStorage.getItem(EMAIL_LOGIN_OTP_KEY) ?? "";

  const focusNext = (index: number) => {
    if (index < OTP_LENGTH - 1) inputsRef.current[index + 1]?.focus();
  };

  const focusPrev = (index: number) => {
    if (index > 0) inputsRef.current[index - 1]?.focus();
  };

  const handleChange = useCallback(
    (index: number, value: string) => {
      const char = value.replace(/\D/g, "").slice(-1);
      const updated = [...digits];
      updated[index] = char;
      setDigits(updated);
      if (char) focusNext(index);
    },
    [digits],
  );

  const handleKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace" && !digits[index]) focusPrev(index);
    },
    [digits],
  );

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (!pasted) return;
    const updated = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((ch, i) => (updated[i] = ch));
    setDigits(updated);
    const nextEmpty = Math.min(pasted.length, OTP_LENGTH - 1);
    inputsRef.current[nextEmpty]?.focus();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otp = digits.join("");

    if (!email) {
      notify.error("Sesión expirada", {
        description: "Por favor vuelve a ingresar tu correo electrónico.",
      });
      navigate("/user/login");
      return;
    }

    if (otp.length < OTP_LENGTH) {
      notify.error("Código incompleto", {
        description: "Ingresa los 6 dígitos del código enviado a tu correo.",
      });
      return;
    }

    setLoading(true);
    try {
      const result = await verifyEmailOTP(email, otp);
      if (result) {
        localStorage.setItem("access_token", result.access);
        localStorage.setItem("refresh_token", result.refresh);
        localStorage.removeItem(EMAIL_LOGIN_OTP_KEY);
        notify.success("¡Bienvenido!", {
          description: "Has iniciado sesión correctamente.",
        });
        navigate("/");
      }
    } catch {
      notify.error("Código inválido", {
        description:
          "El código ingresado es incorrecto o ha expirado. Inténtalo de nuevo.",
      });
      setDigits(Array(OTP_LENGTH).fill(""));
      inputsRef.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex flex-col justify-center py-10 md:py-16 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-2xl h-100 bg-orange-300/30 blur-[100px] rounded-full mix-blend-multiply opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-linear-to-t from-stone-900/5 to-transparent md:hidden"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 w-full">
        <div className="w-full max-w-md mx-auto relative z-10 py-8 px-4 md:px-0">
          <div className="bg-white/70 backdrop-blur-md border border-white/60 p-6 md:p-12 shadow-xl rounded-4xl">
            <div className="text-center mb-8">
              <a href="/" title="Negocuba Home">
                <img
                  src="/negocuba-logo-web.svg"
                  alt="Negocuba Logo"
                  className="mx-auto mb-4 w-3/4 sm:w-1/2"
                />
              </a>
              <span className="inline-block bg-amber-200/50 text-amber-900 font-semibold px-4 py-1.5 rounded-full text-sm mb-4">
                Verificación
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-stone-800 tracking-tight font-display">
                Ingresa tu código
              </h1>
              {email && (
                <p className="mt-3 text-stone-500 text-sm">
                  Enviamos un código de 6 dígitos a{" "}
                  <span className="font-medium text-stone-700">{email}</span>
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex justify-center gap-2 md:gap-3">
                {digits.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => {
                      inputsRef.current[i] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    onPaste={handlePaste}
                    className="w-11 h-14 md:w-12 md:h-16 text-center text-xl md:text-2xl font-bold rounded-xl md:rounded-2xl border border-stone-300 focus:ring-2 focus:ring-orange-400 focus:border-orange-400 bg-white/50 outline-none transition-all text-stone-800 caret-orange-500"
                    autoComplete="one-time-code"
                  />
                ))}
              </div>

              <button
                type="submit"
                className="button-primary flex flex-row justify-center gap-1.5"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    Verificando
                    <Icon
                      icon="eos-icons:three-dots-loading"
                      width="24"
                      height="24"
                    />
                  </>
                ) : (
                  "Verificar código"
                )}
              </button>

              <p className="text-center text-sm text-stone-500">
                ¿No recibiste el código?{" "}
                <a
                  href="/user/login"
                  className="text-orange-600 font-medium hover:underline"
                >
                  Volver a intentar
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
