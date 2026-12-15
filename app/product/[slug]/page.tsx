import { notFound } from "next/navigation";
import InfoPage from "@/components/InfoPage";
import { products } from "@/lib/content";
export function generateStaticParams() { return Object.keys(products).map(slug => ({ slug })); }
export default async function P({ params }: { params: Promise<{ slug: string }> }) {
  const p = products[(await params).slug]; if (!p) notFound();
  return <InfoPage {...p} />;
}
