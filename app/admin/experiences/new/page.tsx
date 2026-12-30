"use client";

import { useActionState } from "react";
import { createExperience } from "../actions";
import { SubmitButton } from "../../_components/SubmitButton";
import Link from "next/link";

const initialState = { error: "" };

const inputClass =
  "w-full px-4 py-2.5 bg-th-soft border border-th-border text-th-ink placeholder:text-th-muted focus:outline-none focus:border-th-ink transition-colors text-sm";
const labelClass = "block text-xs font-bold uppercase tracking-wider text-th-muted mb-1.5";

export default function NewExperiencePage() {
  const [state, formAction] = useActionState(createExperience, initialState);

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-th-border">
        <Link href="/admin/experiences" className="text-th-muted hover:text-th-ink text-sm font-medium transition-colors">
          ← Kembali
        </Link>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-th-ink">
          Tambah Pengalaman Kerja
        </h1>
      </div>

      <form action={formAction} className="bg-th-card border border-th-border p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>
              Nama Perusahaan <span className="text-[#d30005]">*</span>
            </label>
            <input
              name="company_name"
              required
              className={inputClass}
              placeholder="e.g. CV. DBKLIK"
            />
          </div>

          <div>
            <label className={labelClass}>
              Jabatan <span className="text-[#d30005]">*</span>
            </label>
            <input
              name="role"
              required
              className={inputClass}
              placeholder="e.g. Full-Stack Web Developer"
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Lokasi</label>
            <input
              name="location"
              className={inputClass}
              placeholder="e.g. Bandung, Jawa Barat (opsional)"
            />
          </div>

          <div>
            <label className={labelClass}>
              Tanggal Mulai <span className="text-[#d30005]">*</span>
            </label>
            <input
              name="start_date"
              type="date"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Tanggal Selesai</label>
            <input
              name="end_date"
              type="date"
              className={inputClass}
            />
            <p className="text-th-muted text-xs mt-1">Kosongkan jika masih aktif.</p>
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Deskripsi Tugas</label>
            <textarea
              name="description"
              rows={6}
              className={`${inputClass} resize-none`}
              placeholder="Deskripsikan tanggung jawab dan pencapaian selama di posisi ini. Mendukung format Markdown."
            />
          </div>
        </div>

        {state?.error && <p className="text-[#d30005] text-sm font-medium">{state.error}</p>}

        <div className="flex items-center gap-3 pt-2">
          <SubmitButton label="Simpan Pengalaman" />
          <Link
            href="/admin/experiences"
            className="px-5 py-2.5 rounded-full border border-th-border bg-th-soft text-th-ink hover:border-th-ink text-sm font-medium transition-colors"
          >
            Batal
          </Link>
        </div>
      </form>

      <p className="text-th-muted text-xs mt-4">
        Setelah disimpan, Anda dapat menambahkan gambar/screenshot melalui halaman edit.
      </p>
    </div>
  );
}
