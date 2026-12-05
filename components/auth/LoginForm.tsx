"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Props = {
  registered?: boolean;
  authError?: boolean;
};

function messageFor(code: string | undefined, fallback: string) {
  if (code === "invalid_credentials") return "Email atau kata sandi salah.";
  if (code === "email_not_confirmed") return "Email belum dikonfirmasi. Cek inbox Anda, lalu coba masuk lagi.";
  if (code === "over_email_send_rate_limit") {
    return "Terlalu banyak email dikirim. Tunggu beberapa menit, lalu coba lagi.";
  }
  return fallback;
}

export default function LoginForm({ registered, authError }: Props) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(
    authError ? "Sesi tidak valid. Silakan masuk lagi." : null,
  );
  const [emailValue, setEmailValue] = useState("");
  const [canResend, setCanResend] = useState(false);
  const [resendStatus, setResendStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    setLoading(true);
    setError(null);
    setCanResend(false);
    setResendStatus("idle");
    setEmailValue(email);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    if (signInError) {
      setError(messageFor(signInError.code, signInError.message));
      setCanResend(signInError.code === "email_not_confirmed");
      setLoading(false);
      return;
    }

    router.replace("/library");
    router.refresh();
  }

  async function handleResend() {
    setResendStatus("sending");
    const supabase = createClient();
    const { error: resendError } = await supabase.auth.resend({
      type: "signup",
      email: emailValue,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/library`,
      },
    });
    setResendStatus(resendError ? "error" : "sent");
  }

  return (
    <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit}>
      {registered && (
        <p role="status" className="font-label text-label-sm text-success bg-success/10 border border-success/20 rounded-md px-gutter-md py-gutter-sm">
          Akun berhasil dibuat. Cek email konfirmasi, lalu masuk.
        </p>
      )}

      {error && (
        <p role="alert" className="font-label text-label-sm text-error bg-error/10 border border-error/20 rounded-md px-gutter-md py-gutter-sm">
          {error}
        </p>
      )}

      {canResend && (
        <div className="flex flex-col gap-gutter-xs -mt-gutter-sm">
          <button
            type="button"
            onClick={handleResend}
            disabled={resendStatus === "sending" || resendStatus === "sent"}
            className="self-start font-label text-label-sm text-ink underline underline-offset-4 hover:opacity-80 disabled:opacity-60"
          >
            {resendStatus === "sending" ? "Mengirim..." : "Kirim ulang email konfirmasi"}
          </button>
          {resendStatus === "sent" && (
            <span className="font-label text-label-sm text-success">Email konfirmasi terkirim. Cek inbox/spam.</span>
          )}
          {resendStatus === "error" && (
            <span className="font-label text-label-sm text-error">Gagal mengirim ulang. Coba lagi nanti.</span>
          )}
        </div>
      )}

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="login-email" className="font-label text-label-lg text-ink">Email</label>
        <input
          id="login-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="rina@contoh.id"
          className="w-full h-11 px-gutter-md rounded-md bg-paper border border-outline font-body text-body-md text-ink placeholder:text-mute focus:border-ink focus:ring-0 focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <div className="flex items-center justify-between">
          <label htmlFor="login-password" className="font-label text-label-lg text-ink">Kata Sandi</label>
          <a href="#reset" className="font-label text-label-sm text-mute hover:text-ink transition-colors duration-state-change">Lupa kata sandi?</a>
        </div>
        <div className="relative">
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            placeholder="Masukkan kata sandi"
            className="w-full h-11 pl-gutter-md pr-11 rounded-md bg-paper border border-outline font-body text-body-md text-ink placeholder:text-mute focus:border-ink focus:ring-0 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
            className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-full text-mute hover:text-ink transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {showPassword ? "visibility_off" : "visibility"}
            </span>
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-gutter-xs w-full inline-flex items-center justify-center gap-gutter-sm h-12 px-gutter-lg rounded-full bg-primary text-on-primary font-label text-label-lg transition-transform duration-spring-pop ease-spring-pop hover:scale-[1.01] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-60 disabled:pointer-events-none"
      >
        <span>{loading ? "Memproses..." : "Masuk"}</span>
      </button>
    </form>
  );
}
