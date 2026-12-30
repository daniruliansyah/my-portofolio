import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { deleteCertificate, moveCertificate } from "./actions";
import { DeleteButton } from "../_components/DeleteButton";
import { ReorderButtons } from "../_components/ReorderButtons";

function formatDate(date: Date) {
  return new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function CertificatesPage() {
  const certificates = await prisma.certificate.findMany({
    orderBy: [{ sort_order: "asc" }, { issued_date: "desc" }],
  });

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-th-border">
        <div>
          <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-th-ink">
            Sertifikat
          </h1>
          <p className="text-th-muted text-sm mt-0.5">{certificates.length} sertifikat terdaftar</p>
        </div>
        <Link
          href="/admin/certificates/new"
          className="px-5 py-2.5 rounded-full bg-th-btn text-th-btn-ink hover:opacity-85 text-sm font-medium transition-opacity shrink-0"
        >
          + Tambah Sertifikat
        </Link>
      </div>

      <div className="bg-th-card border border-th-border overflow-x-auto">
        {certificates.length === 0 ? (
          <p className="text-th-muted text-sm p-6">Belum ada data sertifikat.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-th-border bg-th-soft">
              <tr>
                <th className="text-left px-4 py-3 text-th-muted text-xs font-bold uppercase tracking-wider w-16">Urutan</th>
                <th className="text-left px-4 py-3 text-th-muted text-xs font-bold uppercase tracking-wider">Nama Sertifikat</th>
                <th className="text-left px-4 py-3 text-th-muted text-xs font-bold uppercase tracking-wider">Lembaga</th>
                <th className="text-left px-4 py-3 text-th-muted text-xs font-bold uppercase tracking-wider">Tanggal Terbit</th>
                <th className="text-left px-4 py-3 text-th-muted text-xs font-bold uppercase tracking-wider">Kedaluwarsa</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-th-border">
              {certificates.map((cert, index) => (
                <tr key={cert.id} className="hover:bg-th-soft/60 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-th-muted text-xs w-4 text-center tabular-nums">{index + 1}</span>
                      <ReorderButtons
                        itemId={cert.id}
                        isFirst={index === 0}
                        isLast={index === certificates.length - 1}
                        moveAction={moveCertificate}
                      />
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <p className="text-th-ink font-medium">{cert.name}</p>
                    {cert.credential_id && (
                      <p className="text-th-muted text-xs mt-0.5">ID: {cert.credential_id}</p>
                    )}
                  </td>
                  <td className="px-4 py-4 text-th-muted">{cert.issuing_org}</td>
                  <td className="px-4 py-4 text-th-muted text-xs">{formatDate(cert.issued_date)}</td>
                  <td className="px-4 py-4 text-th-muted text-xs">
                    {cert.expiration_date ? formatDate(cert.expiration_date) : (
                      <span className="text-[#007d48] font-medium">Tidak kedaluwarsa</span>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-4 justify-end">
                      <Link
                        href={`/admin/certificates/${cert.id}/edit`}
                        className="text-xs font-semibold uppercase tracking-wider text-th-ink hover:text-th-accent underline underline-offset-4 transition-colors"
                      >
                        Edit
                      </Link>
                      <DeleteButton action={deleteCertificate.bind(null, cert.id)} />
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
