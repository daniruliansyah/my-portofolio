"use client";

import { useActionState } from "react";
import Image from "next/image";
import { updateProfilePhoto, changePassword } from "./actions";

const photoInitial = { error: "", success: "" };
const passInitial = { error: "", success: "" };

const inputClass =
  "w-full px-4 py-2.5 bg-th-soft border border-th-border text-th-ink placeholder:text-th-muted focus:outline-none focus:border-th-ink transition-colors text-sm";
const labelClass = "block text-xs font-bold uppercase tracking-wider text-th-muted mb-1.5";

export function ProfilePhotoForm({ currentPhotoUrl }: { currentPhotoUrl: string }) {
  const [state, formAction] = useActionState(updateProfilePhoto, photoInitial);

  return (
    <div className="bg-th-card border border-th-border p-6">
      <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-th-ink mb-1">
        Foto Profil
      </h2>
      <p className="text-th-muted text-xs mb-5">
        Foto ini akan ditampilkan di halaman utama portofolio.
      </p>

      {/* Current photo preview — sharp 0px Nike frame */}
      <div className="relative w-24 h-28 overflow-hidden border border-th-border bg-th-soft mb-5">
        <Image
          src={currentPhotoUrl}
          alt="Foto profil saat ini"
          fill
          unoptimized
          className="object-cover object-top"
        />
      </div>

      <form action={formAction} className="flex flex-col sm:flex-row gap-3 items-start">
        <input
          key={state.success}
          name="photo"
          type="file"
          accept="image/*"
          required
          className="flex-1 w-full text-sm text-th-muted file:mr-4 file:py-2 file:px-4 file:rounded-full file:border file:border-th-border file:bg-th-soft file:text-th-ink hover:file:border-th-ink file:cursor-pointer file:transition-colors file:text-xs file:font-medium"
        />
        <button
          type="submit"
          className="px-6 py-2.5 rounded-full bg-th-btn text-th-btn-ink hover:opacity-85 text-sm font-medium transition-opacity shrink-0"
        >
          Upload Foto
        </button>
      </form>

      {state.error && <p className="text-[#d30005] text-sm font-medium mt-3">{state.error}</p>}
      {state.success && <p className="text-[#007d48] text-sm font-medium mt-3">{state.success}</p>}
    </div>
  );
}

export function ChangePasswordForm() {
  const [state, formAction] = useActionState(changePassword, passInitial);

  return (
    <div className="bg-th-card border border-th-border p-6">
      <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-th-ink mb-1">
        Ganti Password
      </h2>
      <p className="text-th-muted text-xs mb-5">
        Masukkan password saat ini untuk verifikasi, lalu isi password baru.
      </p>

      <form action={formAction} className="space-y-4 max-w-sm">
        <div>
          <label className={labelClass}>Password Saat Ini</label>
          <input
            name="current_password"
            type="password"
            required
            autoComplete="current-password"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Password Baru</label>
          <input
            name="new_password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="Minimal 8 karakter"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Konfirmasi Password Baru</label>
          <input
            name="confirm_password"
            type="password"
            required
            autoComplete="new-password"
            className={inputClass}
          />
        </div>

        {state.error && <p className="text-[#d30005] text-sm font-medium">{state.error}</p>}
        {state.success && <p className="text-[#007d48] text-sm font-medium">{state.success}</p>}

        <button
          type="submit"
          className="px-6 py-2.5 rounded-full bg-th-btn text-th-btn-ink hover:opacity-85 text-sm font-medium transition-opacity"
        >
          Simpan Password
        </button>
      </form>
    </div>
  );
}
