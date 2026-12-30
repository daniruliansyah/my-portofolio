"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({ label = "Simpan" }: { label?: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="px-6 py-2.5 rounded-full bg-th-btn text-th-btn-ink hover:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm transition-opacity"
    >
      {pending ? "Menyimpan..." : label}
    </button>
  );
}
