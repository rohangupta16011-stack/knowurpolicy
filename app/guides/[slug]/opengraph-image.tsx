import { getGuide } from "@/lib/guides";
import { OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = "KnowUrPolicy insurance guide";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image({ params }: { params: { slug: string } }) {
  const guide = getGuide(params.slug);
  return renderOgCard({ eyebrow: "Insurance guide", title: guide?.title ?? "Insurance clauses, explained" });
}
