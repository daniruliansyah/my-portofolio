import Link from "next/link";
import { Mail, Linkedin, Github, Instagram, ArrowUpRight } from "lucide-react";

const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#certificates", label: "Certificates" },
];

const socialLinks = [
  {
    label: "Email",
    display: "ruliansyahdani@gmail.com",
    href: "mailto:ruliansyahdani@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    label: "LinkedIn",
    display: "Dani Ruliansyah",
    href: "https://www.linkedin.com/in/daniruliansyah/",
    icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    display: "daniruliansyah",
    href: "https://github.com/daniruliansyah",
    icon: Github,
    external: true,
  },
  {
    label: "Instagram",
    display: "@ruliansyahdani",
    href: "https://www.instagram.com/ruliansyahdani/",
    icon: Instagram,
    external: true,
  },
];

export default function Footer() {
  return (
    <footer className="mt-12 bg-[var(--footer-bg)] text-[var(--footer-ink)] border-t border-[var(--footer-border)] transition-colors duration-200">
      {/* Crisp Blaugrana kit stripe — visible only in .viscabarca mode */}
      <div className="barca-kit-stripe hidden h-[3px] w-full" aria-hidden="true">
        <span className="flex-1 bg-[#004D98]" />
        <span className="flex-1 bg-[#A50044]" />
        <span className="w-16 bg-[#EDBB00]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--footer-border)]">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="inline-flex items-center justify-center w-7 h-7 bg-[var(--footer-ink)] text-[var(--footer-bg)] text-xs font-display font-extrabold">
                DR
              </span>
              <span className="font-display text-xl font-extrabold uppercase tracking-tight">
                Dani Ruliansyah
              </span>
            </div>
            <p className="text-sm text-[var(--footer-muted)] leading-relaxed max-w-sm">
              Web Developer &amp; Data Analyst/Scientist. Building scalable full-stack web applications, automated data pipelines, and interactive BI dashboards.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-[var(--footer-muted)] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-[var(--footer-ink)] hover:text-[var(--footer-accent)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect / Socials */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-[var(--footer-muted)] mb-4">
              Connect
            </h3>
            <ul className="space-y-2.5">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="group inline-flex items-center gap-2.5 text-sm text-[var(--footer-muted)] hover:text-[var(--footer-accent)] transition-colors"
                    >
                      <Icon size={15} className="shrink-0 text-[var(--footer-muted)] group-hover:text-[var(--footer-accent)] transition-colors" />
                      <span className="text-xs uppercase tracking-wider text-[var(--footer-muted)] group-hover:text-[var(--footer-accent)] transition-colors w-24 shrink-0">
                        {item.label}
                      </span>
                      <span className="underline underline-offset-4 decoration-[var(--footer-border)] group-hover:decoration-current">
                        {item.display}
                      </span>
                      {item.external && (
                        <ArrowUpRight size={13} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-[var(--footer-muted)]">
            © {new Date().getFullYear()} Dani Ruliansyah. All rights reserved.
          </p>
          <p className="text-[11px] text-[var(--footer-muted)]">
            Built with{" "}
            <span className="font-semibold text-[var(--footer-ink)]">Next.js</span>{" "}
            &amp;{" "}
            <span className="font-semibold text-[var(--footer-ink)]">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
