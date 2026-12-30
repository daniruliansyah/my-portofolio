import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full bg-[var(--nav-bg)] border-b border-th-border z-50 transition-colors duration-200">
      {/* Crisp Blaugrana kit stripe — visible only in .viscabarca mode */}
      <div className="barca-kit-stripe hidden h-[3px] w-full" aria-hidden="true">
        <span className="flex-1 bg-[#004D98]" />
        <span className="flex-1 bg-[#A50044]" />
        <span className="w-16 bg-[#EDBB00]" />
      </div>

      <nav className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Brand Lockup — Nike condensed uppercase */}
        <Link
          href="#"
          className="flex items-center gap-2.5 text-lg font-display font-extrabold uppercase tracking-tight text-th-ink hover:opacity-80 transition-opacity"
        >
          <span className="inline-flex items-center justify-center w-7 h-7 bg-th-btn text-th-btn-ink text-xs font-display font-extrabold tracking-normal">
            DR
          </span>
          <span>Dani Ruliansyah</span>
        </Link>

        {/* Right cluster */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Nav links — hidden on mobile */}
          <div className="hidden sm:flex items-center gap-6">
            <Link href="#experience" className="text-th-ink hover:text-th-muted transition-colors text-sm font-medium">
              Experience
            </Link>
            <Link href="#projects" className="text-th-ink hover:text-th-muted transition-colors text-sm font-medium">
              Projects
            </Link>
            <Link href="#skills" className="text-th-ink hover:text-th-muted transition-colors text-sm font-medium">
              Skills
            </Link>
            <Link href="#certificates" className="text-th-ink hover:text-th-muted transition-colors text-sm font-medium">
              Certificates
            </Link>
          </div>

          {/* Social + Theme toggle */}
          <div className="flex items-center gap-2.5 border-l border-th-border pl-4 sm:pl-5">
            <a
              href="https://github.com/daniruliansyah"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-th-soft text-th-ink hover:opacity-75 transition-opacity"
            >
              <Github size={16} />
            </a>
            <a
              href="https://linkedin.com/in/dani-ruliansyah-1039b43aa/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-th-soft text-th-ink hover:opacity-75 transition-opacity"
            >
              <Linkedin size={16} />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  );
}
