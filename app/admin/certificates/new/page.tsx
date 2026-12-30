"use client";

import { useActionState } from "react";
import { createCertificate } from "../actions";
import { SubmitButton } from "../../_components/SubmitButton";
import Link from "next/link";

const initialState = { error: "" };

const inputClass =
  "w-full px-4 py-2.5 bg-th-soft border border-th-border text-th-ink placeholder:text-th-muted focus:outline-none focus:border-th-ink transition-colors text-sm";
const labelClass = "block text-xs font-bold uppercase tracking-wider text-th-muted mb-1.5";

export default function NewCertificatePage() {
  const [state, formAction] = useActionState(createCertificate, initialState);

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-th-border">
        <Link href="/admin/certificates" className="text-th-muted hover:text-th-ink text-sm font-medium transition-colors">
          ← Kembali
        </Link>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-th-ink">
          Tambah Sertifikat
        </h1>
      </div>

      <form action={formAction} className="bg-th-card border border-th-border p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={labelClass}>
              Nama Sertifikat <span className="text-[#d30005]">*</span>
            </label>
            <input
              name="name"
              required
              className={inputClass}
              placeholder="e.g. Associate Data Scientist"
            />
          </div>

          <div>
            <label className={labelClass}>
              Lembaga Penerbit <span className="text-[#d30005]">*</span>
            </label>
            <input
              name="issuing_org"
              required
              className={inputClass}
              placeholder="e.g. BNSP, Coursera, Dicoding"
            />
          </div>

          <div>
            <label className={labelClass}>ID / Nomor Sertifikat</label>
            <input
              name="credential_id"
              className={inputClass}
              placeholder="Opsional"
            />
          </div>

          <div>
            <label className={labelClass}>
              Tanggal Terbit <span className="text-[#d30005]">*</span>
            </label>
            <input
              name="issued_date"
              type="date"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Tanggal Kedaluwarsa</label>
            <input
              name="expiration_date"
              type="date"
              className={inputClass}
            />
            <p className="text-th-muted text-xs mt-1">Kosongkan jika tidak kedaluwarsa.</p>
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>
              Gambar Sertifikat <span className="text-[#d30005]">*</span>
            </label>
            <input
              name="image_file"
              type="file"
              accept="image/*"
              required
              className="w-full text-sm text-th-muted file:mr-4 file:py-2 file:px-4 file:rounded-full file:border file:border-th-border file:bg-th-soft file:text-th-ink hover:file:border-th-ink file:cursor-pointer file:transition-colors file:text-xs file:font-medium"
            />
            <p className="text-th-muted text-xs mt-1">
              Format: JPG, PNG, WebP. Akan diunggah ke Supabase Storage.
            </p>
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>URL Verifikasi</label>
            <input
              name="credential_url"
              type="url"
              className={inputClass}
              placeholder="https://... (opsional)"
            />
          </div>
        </div>

        {state?.error && (
          <p className="text-[#d30005] text-sm font-medium">{state.error}</p>
        )}

        <div className="flex items-center gap-3 pt-2">
          <SubmitButton label="Simpan Sertifikat" />
          <Link
            href="/admin/certificates"
            className="px-5 py-2.5 rounded-full border border-th-border bg-th-soft text-th-ink hover:border-th-ink text-sm font-medium transition-colors"
          >
            Batal
          </Link>
        </div>
      </form>
    </div>
  );
}
