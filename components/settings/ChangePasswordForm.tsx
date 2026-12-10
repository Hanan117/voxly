"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const INPUT =
  "w-full h-11 pl-gutter-md pr-11 rounded-md bg-paper border border-outline font-body text-body-md text-ink placeholder:text-mute focus:border-ink focus:ring-0 focus:outline-none";

const LABEL = "font-label text-label-lg text-ink";

export default function ChangePasswordForm({ email }: { email: string }) {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const current = String(form.get("current") ?? "");
    const next = String(form.get("next") ?? "");
    const confirm = String(form.get("confirm") ?? "");

    setError(null);
    setDone(false);

    if (next.length < 8) {
      setError("Kata sandi baru minimal 8 karakter.");
      return;
    }
    if (next === current) {
      setError("Kata sandi baru harus berbeda dari yang lama.");
      return;
    }
    if (next !== confirm) {
      setError("Ulangi kata sandi baru tidak cocok.");
      return;
    }

    setLoading(true);
    const supabase = createClient();

    // Verifikasi kata sandi lama sebelum mengubah.
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password: current,
    });
    if (authError) {
      setError(
        authError.code === "over_request_rate_limit"
          ? "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi."
          : "Kata sandi saat ini salah.",
      );
      setLoading(false);
      return;
    }

    const { error: updateError } = await supabase.auth.updateUser({ password: next });
    if (updateError) {
      setError(
        updateError.code === "same_password"
          ? "Kata sandi baru harus berbeda dari yang lama."
          : updateError.code === "weak_password"
            ? "Kata sandi terlalu lemah. Gunakan minimal 8 karakter."
            : updateError.message,
      );
      setLoading(false);
      return;
    }

    formEl.reset();
    setDone(true);
    setLoading(false);
  }

  const type = show ? "text" : "password";

  function visibilityToggle() {
    return (
      <button
        type="button"
        aria-label={show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
        aria-pressed={show}
        onClick={() => setShow((visible) => !visible)}
        className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-full text-mute hover:text-ink transition-colors"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          {show ? "visibility_off" : "visibility"}
        </span>
      </button>
    );
  }

  return (
    <form className="mt-gutter-md flex flex-col gap-gutter-sm" onSubmit={handleSubmit}>
      {error ? (
        <p
          role="alert"
          className="font-label text-label-sm text-error bg-error/10 border border-error/20 rounded-md px-gutter-md py-gutter-sm"
        >
          {error}
        </p>
      ) : null}

      {done ? (
        <p
          role="status"
          className="font-label text-label-sm text-success bg-success/10 border border-success/20 rounded-md px-gutter-md py-gutter-sm"
        >
          Kata sandi berhasil diperbarui.
        </p>
      ) : null}

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="pw-current" className={LABEL}>
          Kata sandi saat ini
        </label>
        <div className="relative">
          <input
            id="pw-current"
            name="current"
            type={type}
            required
            autoComplete="current-password"
            placeholder="Kata sandi saat ini"
            className={INPUT}
          />
          {visibilityToggle()}
        </div>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="pw-next" className={LABEL}>
          Kata sandi baru
        </label>
        <div className="relative">
          <input
            id="pw-next"
            name="next"
            type={type}
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="Minimal 8 karakter"
            className={INPUT}
          />
          {visibilityToggle()}
        </div>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="pw-confirm" className={LABEL}>
          Ulangi kata sandi baru
        </label>
        <div className="relative">
          <input
            id="pw-confirm"
            name="confirm"
            type={type}
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="Ulangi kata sandi baru"
            className={INPUT}
          />
          {visibilityToggle()}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-gutter-xs self-start inline-flex h-11 items-center justify-center rounded-full bg-primary px-gutter-lg font-label text-label-lg text-on-primary transition-transform duration-spring-pop ease-spring-pop hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:pointer-events-none"
      >
        {loading ? "Memproses..." : "Perbarui kata sandi"}
      </button>
    </form>
  );
}
