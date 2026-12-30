"use client";

import { useTransition } from "react";

export function DeleteButton({ action }: { action: () => Promise<void> }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={() => {
        if (!confirm("Yakin ingin menghapus data ini?")) return;
        startTransition(async () => {
          await action();
        });
      }}
      disabled={isPending}
      className="text-xs font-semibold uppercase tracking-wider text-[#d30005] hover:opacity-75 disabled:opacity-50 transition-opacity"
    >
      {isPending ? "Menghapus..." : "Hapus"}
    </button>
  );
}
