import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { deleteSkill } from "./actions";
import { DeleteButton } from "../_components/DeleteButton";

export default async function SkillsPage() {
  const skills = await prisma.skill.findMany({
    orderBy: [{ category: "asc" }, { name: "asc" }],
  });

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-th-border">
        <div>
          <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-th-ink">
            Skills
          </h1>
          <p className="text-th-muted text-sm mt-0.5">{skills.length} skill terdaftar</p>
        </div>
        <Link
          href="/admin/skills/new"
          className="px-5 py-2.5 rounded-full bg-th-btn text-th-btn-ink hover:opacity-85 text-sm font-medium transition-opacity shrink-0"
        >
          + Tambah Skill
        </Link>
      </div>

      <div className="bg-th-card border border-th-border overflow-x-auto">
        {skills.length === 0 ? (
          <p className="text-th-muted text-sm p-6">Belum ada data skill.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-th-border bg-th-soft">
              <tr>
                <th className="text-left px-6 py-3 text-th-muted text-xs font-bold uppercase tracking-wider">Nama</th>
                <th className="text-left px-6 py-3 text-th-muted text-xs font-bold uppercase tracking-wider">Kategori</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-th-border">
              {skills.map((skill) => (
                <tr key={skill.id} className="hover:bg-th-soft/60 transition-colors">
                  <td className="px-6 py-4 text-th-ink font-medium">{skill.name}</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-full bg-th-soft border border-th-border text-th-ink text-xs font-medium">
                      {skill.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4 justify-end">
                      <Link
                        href={`/admin/skills/${skill.id}/edit`}
                        className="text-xs font-semibold uppercase tracking-wider text-th-ink hover:text-th-accent underline underline-offset-4 transition-colors"
                      >
                        Edit
                      </Link>
                      <DeleteButton action={deleteSkill.bind(null, skill.id)} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
