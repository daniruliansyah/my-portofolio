import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { deleteProject, moveProject } from "./actions";
import { DeleteButton } from "../_components/DeleteButton";
import { ReorderButtons } from "../_components/ReorderButtons";

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: [{ sort_order: "asc" }, { created_at: "asc" }],
    include: {
      _count: { select: { medias: true, skills: true } },
    },
  });

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-th-border">
        <div>
          <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-th-ink">
            Proyek
          </h1>
          <p className="text-th-muted text-sm mt-0.5">{projects.length} proyek terdaftar</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="px-5 py-2.5 rounded-full bg-th-btn text-th-btn-ink hover:opacity-85 text-sm font-medium transition-opacity shrink-0"
        >
          + Tambah Proyek
        </Link>
      </div>

      <div className="bg-th-card border border-th-border overflow-x-auto">
        {projects.length === 0 ? (
          <p className="text-th-muted text-sm p-6">Belum ada data proyek.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-th-border bg-th-soft">
              <tr>
                <th className="text-left px-4 py-3 text-th-muted text-xs font-bold uppercase tracking-wider w-16">Urutan</th>
                <th className="text-left px-4 py-3 text-th-muted text-xs font-bold uppercase tracking-wider">Judul</th>
                <th className="text-left px-4 py-3 text-th-muted text-xs font-bold uppercase tracking-wider">Kategori</th>
                <th className="text-left px-4 py-3 text-th-muted text-xs font-bold uppercase tracking-wider">Skill</th>
                <th className="text-left px-4 py-3 text-th-muted text-xs font-bold uppercase tracking-wider">Gambar</th>
                <th className="text-left px-4 py-3 text-th-muted text-xs font-bold uppercase tracking-wider">Featured</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-th-border">
              {projects.map((project, index) => (
                <tr key={project.id} className="hover:bg-th-soft/60 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-th-muted text-xs w-4 text-center tabular-nums">{index + 1}</span>
                      <ReorderButtons
                        itemId={project.id}
                        isFirst={index === 0}
                        isLast={index === projects.length - 1}
                        moveAction={moveProject}
                      />
                    </div>
                  </td>
                  <td className="px-4 py-4 text-th-ink font-medium">{project.title}</td>
                  <td className="px-4 py-4">
                    <span className="px-2.5 py-1 rounded-full bg-th-soft border border-th-border text-th-ink text-xs font-medium">
                      {project.category}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-th-muted text-xs">
                    {project._count.skills} skill
                  </td>
                  <td className="px-4 py-4 text-th-muted text-xs">
                    {project._count.medias} gambar
                  </td>
                  <td className="px-4 py-4">
                    {project.featured ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#EDBB00] text-[#111111] text-[11px] font-bold uppercase tracking-wider">
                        Ya
                      </span>
                    ) : (
                      <span className="text-th-muted text-xs">—</span>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-4 justify-end">
                      <Link
                        href={`/admin/projects/${project.id}/edit`}
                        className="text-xs font-semibold uppercase tracking-wider text-th-ink hover:text-th-accent underline underline-offset-4 transition-colors"
                      >
                        Edit
                      </Link>
                      <DeleteButton action={deleteProject.bind(null, project.id)} />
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
