import { notFound } from "next/navigation";
import InfoPage from "@/components/InfoPage";
import { platform } from "@/lib/content";
export function generateStaticParams() { return Object.keys(platform).map(slug => ({ slug })); }
export default async function P({ params }: { params: Promise<{ slug: string }> }) {
  const p = platform[(await params).slug]; if (!p) notFound();
  return <InfoPage {...p} />;
}
