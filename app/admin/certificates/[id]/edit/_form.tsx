"use client";

import { useActionState } from "react";
import { updateCertificate } from "../../actions";
import { SubmitButton } from "../../../_components/SubmitButton";
import Link from "next/link";
import Image from "next/image";
import type { Certificate } from "@prisma/client";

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

export function EditCertificateForm({ cert }: { cert: Certificate }) {
  const updateWithId = updateCertificate.bind(null, cert.id);
  const [state, formAction] = useActionState(updateWithId, initialState);

  return (
    <form action={formAction} className="bg-th-card border border-th-border p-6 space-y-4">
      {/* Hidden: kirim URL gambar lama agar tidak hilang jika tidak upload baru */}
      <input type="hidden" name="existing_image_url" value={cert.image_url} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className={labelClass}>
            Nama Sertifikat <span className="text-[#d30005]">*</span>
          </label>
          <input
            name="name"
            required
            defaultValue={cert.name}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            Lembaga Penerbit <span className="text-[#d30005]">*</span>
          </label>
          <input
            name="issuing_org"
            required
            defaultValue={cert.issuing_org}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>ID / Nomor Sertifikat</label>
          <input
            name="credential_id"
            defaultValue={cert.credential_id ?? ""}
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
            defaultValue={toDateInputValue(cert.issued_date)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Tanggal Kedaluwarsa</label>
          <input
            name="expiration_date"
            type="date"
            defaultValue={toDateInputValue(cert.expiration_date)}
            className={inputClass}
          />
          <p className="text-th-muted text-xs mt-1">Kosongkan jika tidak kedaluwarsa.</p>
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass}>Ganti Gambar Sertifikat</label>

          {/* Preview gambar saat ini */}
          <div className="mb-3 relative w-48 h-32 overflow-hidden border border-th-border bg-th-soft">
            <Image
              src={cert.image_url}
              alt="Gambar sertifikat saat ini"
              fill
              unoptimized
              className="object-cover"
            />
          </div>

          <input
            name="image_file"
            type="file"
            accept="image/*"
            className="w-full text-sm text-th-muted file:mr-4 file:py-2 file:px-4 file:rounded-full file:border file:border-th-border file:bg-th-soft file:text-th-ink hover:file:border-th-ink file:cursor-pointer file:transition-colors file:text-xs file:font-medium"
          />
          <p className="text-th-muted text-xs mt-1">
            Biarkan kosong jika tidak ingin mengganti gambar. Gambar lama akan dihapus otomatis.
          </p>
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass}>URL Verifikasi</label>
          <input
            name="credential_url"
            type="url"
            defaultValue={cert.credential_url ?? ""}
            className={inputClass}
            placeholder="https://... (opsional)"
          />
        </div>
      </div>

      {state?.error && (
        <p className="text-[#d30005] text-sm font-medium">{state.error}</p>
      )}

      <div className="flex items-center gap-3 pt-2">
        <SubmitButton label="Perbarui Sertifikat" />
        <Link
          href="/admin/certificates"
          className="px-5 py-2.5 rounded-full border border-th-border bg-th-soft text-th-ink hover:border-th-ink text-sm font-medium transition-colors"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}
