import Link from "next/link";
import { notFound } from "next/navigation";
import { getResursa, RESURSE } from "@/lib/resurse-data";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return RESURSE.map((r) => ({ slug: r.slug }));
}

export default async function ResursaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resursa = getResursa(slug);
  if (!resursa) notFound();

  return (
    <div className="space-y-5">
      <Link href="/resurse" className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <ArrowLeft className="size-4" /> Resurse
      </Link>

      <div>
        <h1 className="font-display text-xl font-bold">{resursa.titlu}</h1>
        <p className="mt-1 text-xs text-muted-foreground">{resursa.minute} min citire</p>
      </div>

      <div className="space-y-4 text-sm leading-relaxed text-foreground/90">
        {resursa.continut.map((paragraf, i) => (
          <p key={i}>{paragraf}</p>
        ))}
      </div>
    </div>
  );
}
