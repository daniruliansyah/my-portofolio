import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { EditCertificateForm } from "./_form";

export default async function EditCertificatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cert = await prisma.certificate.findUnique({ where: { id } });

  if (!cert) notFound();

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-th-border">
        <Link href="/admin/certificates" className="text-th-muted hover:text-th-ink text-sm font-medium transition-colors">
          ← Kembali
        </Link>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-th-ink">
          Edit Sertifikat
        </h1>
      </div>
      <EditCertificateForm cert={cert} />
    </div>
  );
}
