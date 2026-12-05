"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function messageFor(code: string | undefined, fallback: string) {
  if (code === "user_already_exists" || code === "email_exists") {
    return "Email sudah terdaftar. Silakan masuk.";
  }
  if (code === "weak_password") return "Kata sandi terlalu lemah. Gunakan minimal 8 karakter.";
  if (code === "email_address_invalid") return "Format email tidak valid.";
  if (code === "over_email_send_rate_limit") {
    return "Terlalu banyak email dikirim. Tunggu beberapa menit, lalu coba lagi.";
  }
  return fallback;
}

export default function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const fullName = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/library`,
      },
    });

    if (signUpError) {
      setError(messageFor(signUpError.code, signUpError.message));
      setLoading(false);
      return;
    }

    // Supabase mengembalikan user tanpa identity kalau email sudah dipakai.
    if (data.user && data.user.identities && data.user.identities.length === 0) {
      setError("Email sudah terdaftar. Silakan masuk.");
      setLoading(false);
      return;
    }

    if (data.session) {
      router.replace("/library");
      router.refresh();
      return;
    }

    // Email confirmation aktif: belum ada session sampai link diklik.
    router.push("/login?registered=1");
  }

  return (
    <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit}>
      {error && (
        <p role="alert" className="font-label text-label-sm text-error bg-error/10 border border-error/20 rounded-md px-gutter-md py-gutter-sm">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="reg-name" className="font-label text-label-lg text-ink">Nama Lengkap</label>
        <input
          id="reg-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Rina Pratiwi"
          className="w-full h-11 px-gutter-md rounded-md bg-paper border border-outline font-body text-body-md text-ink placeholder:text-mute focus:border-ink focus:ring-0 focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="reg-email" className="font-label text-label-lg text-ink">Email</label>
        <input
          id="reg-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="rina@contoh.id"
          className="w-full h-11 px-gutter-md rounded-md bg-paper border border-outline font-body text-body-md text-ink placeholder:text-mute focus:border-ink focus:ring-0 focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="reg-password" className="font-label text-label-lg text-ink">Kata Sandi</label>
        <div className="relative">
          <input
            id="reg-password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="Minimal 8 karakter"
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
        <span>{loading ? "Memproses..." : "Buat Akun"}</span>
      </button>
    </form>
  );
}
