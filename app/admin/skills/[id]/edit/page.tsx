import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { EditSkillForm } from "./_form";

export default async function EditSkillPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const skill = await prisma.skill.findUnique({ where: { id } });

  if (!skill) notFound();

  return (
    <div className="max-w-lg">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-th-border">
        <Link href="/admin/skills" className="text-th-muted hover:text-th-ink text-sm font-medium transition-colors">
          ← Kembali
        </Link>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-th-ink">
          Edit Skill
        </h1>
      </div>
      <EditSkillForm skill={skill} />
    </div>
  );
}
