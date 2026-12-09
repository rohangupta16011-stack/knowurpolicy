import { getPolicy } from "@/lib/policies";
import { OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = "KnowUrPolicy policy explainer";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image({ params }: { params: { slug: string } }) {
  const policy = getPolicy(params.slug);
  return renderOgCard({
    eyebrow: policy ? `${policy.insurer} · policy wording` : "Policy wording",
    title: policy?.title ?? "Health insurance policy, explained",
  });
}
