import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AvisoDemo } from "./AvisoDemo";

const TIPOS = ["esgotada", "erro", "404"];

export const metadata: Metadata = { title: "Vitrine: TelaAviso", robots: { index: false, follow: false } };
export const generateStaticParams = () => TIPOS.map((tipo) => ({ tipo }));

export default async function VitrineAviso({ params }: { params: Promise<{ tipo: string }> }) {
  const { tipo } = await params;
  if (!TIPOS.includes(tipo)) notFound();
  return <AvisoDemo tipo={tipo} />;
}
