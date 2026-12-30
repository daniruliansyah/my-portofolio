import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { deleteExperience } from "./actions";
import { DeleteButton } from "../_components/DeleteButton";

function formatPeriod(start: Date, end: Date | null) {
  const fmt = (d: Date) =>
    new Date(d).toLocaleDateString("id-ID", { month: "short", year: "numeric" });
  return `${fmt(start)} — ${end ? fmt(end) : "Sekarang"}`;
}

export default async function ExperiencesPage() {
  const experiences = await prisma.workExperience.findMany({
    orderBy: { start_date: "desc" },
    include: { _count: { select: { medias: true } } },
  });

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-th-border">
        <div>
          <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-th-ink">
            Pengalaman Kerja
          </h1>
          <p className="text-th-muted text-sm mt-0.5">
            {experiences.length} entri terdaftar
          </p>
        </div>
        <Link
          href="/admin/experiences/new"
          className="px-5 py-2.5 rounded-full bg-th-btn text-th-btn-ink hover:opacity-85 text-sm font-medium transition-opacity shrink-0"
        >
          + Tambah Pengalaman
        </Link>
      </div>

      <div className="bg-th-card border border-th-border overflow-x-auto">
        {experiences.length === 0 ? (
          <p className="text-th-muted text-sm p-6">Belum ada data pengalaman kerja.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-th-border bg-th-soft">
              <tr>
                <th className="text-left px-6 py-3 text-th-muted text-xs font-bold uppercase tracking-wider">Perusahaan</th>
                <th className="text-left px-6 py-3 text-th-muted text-xs font-bold uppercase tracking-wider">Jabatan</th>
                <th className="text-left px-6 py-3 text-th-muted text-xs font-bold uppercase tracking-wider">Periode</th>
                <th className="text-left px-6 py-3 text-th-muted text-xs font-bold uppercase tracking-wider">Gambar</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-th-border">
              {experiences.map((exp) => (
                <tr key={exp.id} className="hover:bg-th-soft/60 transition-colors">
                  <td className="px-6 py-4 text-th-ink font-medium">{exp.company_name}</td>
                  <td className="px-6 py-4 text-th-muted">{exp.role}</td>
                  <td className="px-6 py-4 text-th-muted text-xs">
                    {formatPeriod(exp.start_date, exp.end_date)}
                  </td>
                  <td className="px-6 py-4 text-th-muted text-xs">
                    {exp._count.medias} gambar
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4 justify-end">
                      <Link
                        href={`/admin/experiences/${exp.id}/edit`}
                        className="text-xs font-semibold uppercase tracking-wider text-th-ink hover:text-th-accent underline underline-offset-4 transition-colors"
                      >
                        Edit
                      </Link>
                      <DeleteButton action={deleteExperience.bind(null, exp.id)} />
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
