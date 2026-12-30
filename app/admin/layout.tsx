import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ExternalLink, LogOut } from "lucide-react";

const navLinks = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/experiences", label: "Pengalaman" },
  { href: "/admin/projects", label: "Proyek" },
  { href: "/admin/skills", label: "Skill" },
  { href: "/admin/certificates", label: "Sertifikat" },
  { href: "/admin/settings", label: "Pengaturan" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) redirect("/login");

  return (
    <div className="min-h-screen flex bg-th-bg text-th-ink">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 bg-th-card border-r border-th-border flex flex-col">
        {/* Crisp Blaugrana kit stripe — visible only in .viscabarca mode */}
        <div className="barca-kit-stripe hidden h-[3px] w-full" aria-hidden="true">
          <span className="flex-1 bg-[#004D98]" />
          <span className="flex-1 bg-[#A50044]" />
          <span className="w-10 bg-[#EDBB00]" />
        </div>

        <div className="px-5 py-5 border-b border-th-border flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-6 h-6 bg-th-btn text-th-btn-ink text-[11px] font-display font-extrabold shrink-0">
                DR
              </span>
              <span className="font-display font-extrabold uppercase tracking-tight text-lg leading-none">
                Owner Panel
              </span>
            </div>
            <p className="text-xs text-th-muted mt-1.5 truncate">{session.user?.email}</p>
          </div>
          <ThemeToggle />
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-3 py-2.5 text-sm font-medium text-th-muted hover:text-th-ink hover:bg-th-soft border-l-2 border-transparent hover:border-th-ink transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-th-border space-y-2">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full px-4 py-2 rounded-full bg-th-soft border border-th-border text-th-ink hover:border-th-ink text-xs font-medium transition-colors"
          >
            <ExternalLink size={13} /> Lihat Portofolio
          </Link>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/login" });
            }}
          >
            <button
              type="submit"
              className="flex items-center justify-center gap-2 w-full px-4 py-2 rounded-full border border-th-border text-th-muted hover:text-th-ink hover:border-th-ink text-xs font-medium transition-colors"
            >
              <LogOut size={13} /> Keluar
            </button>
          </form>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 sm:p-8 overflow-auto">{children}</main>
    </div>
  );
}
