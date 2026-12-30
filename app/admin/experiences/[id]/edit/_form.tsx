"use client";

import { useActionState } from "react";
import { updateExperience } from "../../actions";
import { SubmitButton } from "../../../_components/SubmitButton";
import Link from "next/link";
import type { WorkExperience } from "@prisma/client";

const initialState = { error: "" };

const inputClass =
  "w-full px-4 py-2.5 bg-th-soft border border-th-border text-th-ink placeholder:text-th-muted focus:outline-none focus:border-th-ink transition-colors text-sm";
const labelClass = "block text-xs font-bold uppercase tracking-wider text-th-muted mb-1.5";

function toDateInputValue(date: Date | null): string {
  if (!date) return "";
  const d = new Date(date);
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function EditExperienceForm({ experience }: { experience: WorkExperience }) {
  const updateWithId = updateExperience.bind(null, experience.id);
  const [state, formAction] = useActionState(updateWithId, initialState);

  return (
    <form action={formAction} className="bg-th-card border border-th-border p-6 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>
            Nama Perusahaan <span className="text-[#d30005]">*</span>
          </label>
          <input
            name="company_name"
            required
            defaultValue={experience.company_name}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            Jabatan <span className="text-[#d30005]">*</span>
          </label>
          <input
            name="role"
            required
            defaultValue={experience.role}
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass}>Lokasi</label>
          <input
            name="location"
            defaultValue={experience.location ?? ""}
            className={inputClass}
            placeholder="Opsional"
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
            defaultValue={toDateInputValue(experience.start_date)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Tanggal Selesai</label>
          <input
            name="end_date"
            type="date"
            defaultValue={toDateInputValue(experience.end_date)}
            className={inputClass}
          />
          <p className="text-th-muted text-xs mt-1">Kosongkan jika masih aktif.</p>
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass}>Deskripsi Tugas</label>
          <textarea
            name="description"
            rows={6}
            defaultValue={experience.description}
            className={`${inputClass} resize-none`}
            placeholder="Mendukung format Markdown."
          />
        </div>
      </div>

      {state?.error && <p className="text-[#d30005] text-sm font-medium">{state.error}</p>}

      <div className="flex items-center gap-3 pt-2">
        <SubmitButton label="Perbarui Pengalaman" />
        <Link
          href="/admin/experiences"
          className="px-5 py-2.5 rounded-full border border-th-border bg-th-soft text-th-ink hover:border-th-ink text-sm font-medium transition-colors"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}
