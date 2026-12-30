import { prisma } from "@/lib/prisma";
import Link from "next/link";

async function getStats() {
  const [experiences, projects, skills, certificates] = await Promise.all([
    prisma.workExperience.count(),
    prisma.project.count(),
    prisma.skill.count(),
    prisma.certificate.count(),
  ]);
  return { experiences, projects, skills, certificates };
}

const statCards = [
  { key: "experiences", label: "Pengalaman Kerja", href: "/admin/experiences" },
  { key: "projects", label: "Proyek", href: "/admin/projects" },
  { key: "skills", label: "Skill", href: "/admin/skills" },
  { key: "certificates", label: "Sertifikat", href: "/admin/certificates" },
] as const;

export default async function AdminDashboardPage() {
  const stats = await getStats();

  return (
    <div>
      <div className="mb-8 pb-4 border-b border-th-border">
        <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-th-ink">
          Dashboard
        </h1>
        <p className="text-th-muted text-sm mt-1">Ringkasan data portofolio Anda</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <Link
            key={card.key}
            href={card.href}
            className="barca-card bg-th-card border border-th-border p-5 hover:border-th-ink transition-colors group"
          >
            <p className="font-display text-4xl font-extrabold text-th-ink group-hover:text-th-accent transition-colors leading-none">
              {stats[card.key]}
            </p>
            <p className="text-xs font-bold uppercase tracking-wider text-th-muted mt-3">
              {card.label}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
