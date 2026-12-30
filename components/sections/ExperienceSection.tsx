"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import type { Prisma } from "@prisma/client";
import { SectionHeader } from "./SectionHeader";
import { MapPin, Calendar, ChevronDown } from "lucide-react";
import Lightbox, { type LightboxImage } from "@/components/Lightbox";

type WorkExperienceWithMedias = Prisma.WorkExperienceGetPayload<{
  include: { medias: true };
}>;

interface Props {
  workExperiences: WorkExperienceWithMedias[];
}

function formatPeriod(start: Date, end: Date | null): string {
  const opts: Intl.DateTimeFormatOptions = { month: "short", year: "numeric" };
  const startStr = new Date(start).toLocaleDateString("id-ID", opts);
  const endStr = end ? new Date(end).toLocaleDateString("id-ID", opts) : "Sekarang";
  return `${startStr} – ${endStr}`;
}

interface LightboxState {
  images: LightboxImage[];
  initialIndex: number;
}

export default function ExperienceSection({ workExperiences }: Props) {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  if (workExperiences.length === 0) return null;

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="mb-20 scroll-mt-20">
      <SectionHeader label="Work Experience" />

      <div className="relative">
        {/* Vertical timeline line */}
        <div
          className="timeline-line absolute left-[11px] top-2 bottom-2 w-[2px] bg-th-border rounded-full"
          aria-hidden="true"
        />

        <div className="space-y-4 pl-8">
          {workExperiences.map((exp, i) => {
            const isOpen = Boolean(openIds[exp.id]);
            const hasDetails = Boolean(exp.description) || exp.medias.length > 0;

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute -left-8 top-5 w-[10px] h-[10px] rounded-full border-2 transition-colors ${
                    isOpen
                      ? "border-th-accent bg-th-accent"
                      : "border-th-border bg-th-bg"
                  }`}
                  style={{ marginLeft: "-4px" }}
                />

                <div
                  className={`barca-card bg-th-card border transition-colors duration-200 ${
                    isOpen ? "border-th-ink" : "border-th-border hover:border-th-ink"
                  }`}
                >
                  {/* Clickable summary header */}
                  <button
                    type="button"
                    onClick={() => hasDetails && toggleItem(exp.id)}
                    aria-expanded={hasDetails ? isOpen : undefined}
                    className={`w-full text-left p-5 flex items-start justify-between gap-4 group ${
                      hasDetails ? "cursor-pointer" : "cursor-default"
                    }`}
                  >
                    <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <div>
                        <h3 className="text-base font-medium text-th-ink group-hover:text-th-accent transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-th-muted">
                          {exp.company_name}
                        </p>
                      </div>

                      <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-th-badge-bg text-th-badge px-3 py-1 rounded-full border border-th-border">
                          <Calendar size={11} />
                          {formatPeriod(exp.start_date, exp.end_date)}
                        </span>
                        {exp.location && (
                          <span className="inline-flex items-center gap-1 text-xs text-th-muted">
                            <MapPin size={11} /> {exp.location}
                          </span>
                        )}
                      </div>
                    </div>

                    {hasDetails && (
                      <ChevronDown
                        size={18}
                        strokeWidth={1.5}
                        className={`shrink-0 mt-1 text-th-muted group-hover:text-th-ink transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-th-ink" : ""
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  {/* Collapsible details: description + media */}
                  <AnimatePresence initial={false}>
                    {isOpen && hasDetails && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-3 border-t border-th-border space-y-4">
                          {exp.description && (
                            <p className="text-sm text-th-muted leading-relaxed whitespace-pre-line">
                              {exp.description}
                            </p>
                          )}

                          {exp.medias.length > 0 && (
                            <div className="flex gap-3 overflow-x-auto pb-1 -mb-1">
                              {exp.medias.map((media, mediaIdx) => (
                                <button
                                  key={media.id}
                                  type="button"
                                  onClick={() =>
                                    setLightbox({
                                      images: exp.medias.map((m) => ({
                                        src: m.image_url,
                                        alt: m.caption ?? "",
                                      })),
                                      initialIndex: mediaIdx,
                                    })
                                  }
                                  className="group/thumb relative shrink-0 w-36 h-24 overflow-hidden bg-th-soft border border-th-border cursor-pointer"
                                  aria-label={media.caption ?? "Lihat gambar"}
                                >
                                  <Image
                                    src={media.image_url}
                                    alt={media.caption ?? "Screenshot"}
                                    fill
                                    unoptimized
                                    className="object-cover group-hover/thumb:scale-105 transition-transform duration-300"
                                    sizes="144px"
                                  />
                                  <div className="absolute inset-0 bg-black/0 group-hover/thumb:bg-black/25 transition-colors duration-300" />
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <Lightbox
            images={lightbox.images}
            initialIndex={lightbox.initialIndex}
            onClose={() => setLightbox(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
