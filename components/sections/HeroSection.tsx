"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, GraduationCap } from "lucide-react";
import Image from "next/image";

interface Props {
  profilePhotoUrl: string;
}

export default function HeroSection({ profilePhotoUrl }: Props) {
  const [imgSrc, setImgSrc] = useState(profilePhotoUrl || "/images/profile.png");
  return (
    <section className="pt-24 sm:pt-28 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
        {/* Left: Editorial Display Lockup & Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="md:col-span-7 flex flex-col items-start text-left order-2 md:order-1"
        >
          {/* Status & Education Badges — Nike pill chips */}
          <div className="flex flex-wrap gap-2 mb-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-th-soft text-th-ink text-xs font-medium border border-th-border">
              <span className="relative flex h-2 w-2 shrink-0">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: "var(--accent3)" }}
                />
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ backgroundColor: "var(--accent2)" }}
                />
              </span>
              Junior IT Intern (MagangHub) · PT Bank Syariah Indonesia
            </span>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-th-soft text-th-ink text-xs font-medium border border-th-border">
              <GraduationCap size={13} className="shrink-0" />
              Airlangga University · Bachelor of Applied Computer Science · GPA 3.52
            </span>
          </div>

          {/* Towering Uppercase Display Headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-[68px] font-extrabold uppercase tracking-tight text-th-ink leading-[0.92] mb-5">
            Web Developer &amp;{" "}
            <span className="text-th-accent">Data Analyst / Scientist.</span>
          </h1>

          {/* Bio */}
          <p className="text-base text-th-muted leading-relaxed mb-8 max-w-2xl">
            Hi, I&apos;m a 22-year-old Informatics Engineering (D4) graduate from Airlangga University, originally from Surabaya and currently based in Jakarta. I bridge the gap between software engineering and data analytics by building scalable full-stack web applications, automated data pipelines, and interactive BI dashboards that turn complex problems into actionable business insights.
          </p>

          {/* Two-tone Nike Pill CTAs */}
          <div className="flex flex-wrap gap-3">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=ruliansyahdani@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full font-medium text-sm bg-th-btn text-th-btn-ink hover:opacity-85 active:scale-[0.98] transition-all duration-200"
            >
              Hubungi Saya <ArrowRight size={16} />
            </a>
            <a
              href="https://github.com/daniruliansyah"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full font-medium text-sm bg-th-soft text-th-ink border border-th-border hover:border-th-ink active:scale-[0.98] transition-all duration-200"
            >
              <Github size={16} /> GitHub
            </a>
          </div>
        </motion.div>

        {/* Right: Sharp Editorial Portrait Card (rounded-none on soft-cloud) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
          className="md:col-span-5 order-1 md:order-2 flex justify-center md:justify-end"
        >
          <div className="w-full max-w-[320px] sm:max-w-[360px] bg-th-soft border border-th-border">
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-th-soft">
              <Image
                src={imgSrc}
                alt="Foto Profil Dani Ruliansyah"
                fill
                unoptimized
                onError={() => setImgSrc("/images/profile.png")}
                className="object-cover object-top"
                priority
                sizes="(max-width: 768px) 320px, 360px"
              />
            </div>

            {/* Crisp Blaugrana stripe inside .viscabarca, hairline in Light/Dark */}
            <div className="barca-kit-stripe hidden h-1 w-full" aria-hidden="true">
              <span className="flex-1 bg-[#004D98]" />
              <span className="flex-1 bg-[#A50044]" />
              <span className="w-12 bg-[#EDBB00]" />
            </div>

            <div className="px-4 py-3 flex items-center justify-between border-t border-th-border bg-th-card">
              <span className="text-xs font-bold uppercase tracking-widest text-th-ink">
                Dani Ruliansyah
              </span>
              <span className="text-[11px] font-medium uppercase tracking-wider text-th-muted">
                Full-Stack · Data
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Hairline divider below hero */}
      <div className="mt-14 w-full h-px bg-th-border" />
    </section>
  );
}
