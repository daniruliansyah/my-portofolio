"use client";

import { useActionState, useTransition } from "react";
import Image from "next/image";
import { SubmitButton } from "./SubmitButton";

type MediaItem = {
  id: string;
  image_url: string;
  caption: string | null;
  sort_order: number;
};

type UploadState = { error: string };

type Props = {
  medias: MediaItem[];
  uploadAction: (prevState: UploadState, formData: FormData) => Promise<UploadState>;
  deleteAction: (mediaId: string) => Promise<void>;
  setCoverAction?: (mediaId: string) => Promise<void>;
};

function MediaDeleteButton({
  mediaId,
  deleteAction,
}: {
  mediaId: string;
  deleteAction: (id: string) => Promise<void>;
}) {
  const [isPending, startTransition] = useTransition();
  return (
    <button
      onClick={() => {
        if (!confirm("Hapus gambar ini?")) return;
        startTransition(async () => {
          await deleteAction(mediaId);
        });
      }}
      disabled={isPending}
      className="absolute top-1.5 right-1.5 bg-black/80 hover:bg-[#d30005] text-white text-[11px] font-medium px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition disabled:opacity-50"
    >
      {isPending ? "..." : "Hapus"}
    </button>
  );
}

function SetCoverButton({
  mediaId,
  setCoverAction,
}: {
  mediaId: string;
  setCoverAction: (id: string) => Promise<void>;
}) {
  const [isPending, startTransition] = useTransition();
  return (
    <button
      onClick={() => {
        startTransition(async () => {
          await setCoverAction(mediaId);
        });
      }}
      disabled={isPending}
      className="absolute bottom-1.5 left-1.5 bg-black/80 hover:bg-[#004D98] text-white text-[11px] font-medium px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition disabled:opacity-50"
    >
      {isPending ? "..." : "★ Cover"}
    </button>
  );
}

export function MediaSection({ medias, uploadAction, deleteAction, setCoverAction }: Props) {
  const [state, formAction] = useActionState(uploadAction, { error: "" });

  const coverIndex = setCoverAction
    ? medias.findIndex((m) => m.sort_order < 0)
    : -1;
  const effectiveCoverIndex = coverIndex >= 0 ? coverIndex : 0;

  return (
    <div className="bg-th-card border border-th-border p-6 mt-6">
      <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-th-ink mb-1">
        Galeri Gambar
      </h2>
      <p className="text-th-muted text-xs mb-4">
        {medias.length} gambar tersimpan
        {setCoverAction && medias.length > 0 && (
          <span className="ml-2 text-th-muted">
            — gambar ber-badge <span className="font-bold text-th-ink">★ Cover</span> tampil sebagai thumbnail di halaman utama
          </span>
        )}
      </p>

      {medias.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
          {medias.map((media, index) => {
            const isCover = setCoverAction && index === effectiveCoverIndex;
            return (
              <div key={media.id} className="relative group">
                <div className="relative w-full aspect-video overflow-hidden border border-th-border bg-th-soft">
                  <Image
                    src={media.image_url}
                    alt={media.caption ?? "Gambar"}
                    fill
                    unoptimized
                    className="object-cover"
                  />

                  {/* Cover badge */}
                  {isCover && (
                    <div className="absolute top-1.5 left-1.5 bg-[#EDBB00] text-[#111111] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                      ★ Cover
                    </div>
                  )}

                  {/* Set as cover button (non-cover items only) */}
                  {setCoverAction && !isCover && (
                    <SetCoverButton mediaId={media.id} setCoverAction={setCoverAction} />
                  )}

                  <MediaDeleteButton mediaId={media.id} deleteAction={deleteAction} />
                </div>

                {media.caption && (
                  <p className="text-xs text-th-muted mt-1.5 truncate">{media.caption}</p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {medias.length === 0 && (
        <p className="text-th-muted text-sm mb-4">Belum ada gambar ditambahkan.</p>
      )}

      <form action={formAction} className="flex flex-col sm:flex-row gap-3 items-start border-t border-th-border pt-4">
        <div className="flex-1 space-y-2 w-full">
          <input
            key={state.error}
            name="image"
            type="file"
            accept="image/*"
            required
            className="w-full text-sm text-th-muted file:mr-4 file:py-2 file:px-4 file:rounded-full file:border file:border-th-border file:bg-th-soft file:text-th-ink hover:file:border-th-ink file:cursor-pointer file:transition-colors file:text-xs file:font-medium"
          />
          <input
            name="caption"
            placeholder="Keterangan gambar (opsional)"
            className="w-full px-3 py-2 bg-th-soft border border-th-border text-th-ink placeholder:text-th-muted text-sm focus:outline-none focus:border-th-ink transition-colors"
          />
        </div>
        <SubmitButton label="Upload" />
      </form>

      {state?.error && (
        <p className="text-[#d30005] text-sm mt-2">{state.error}</p>
      )}
    </div>
  );
}
