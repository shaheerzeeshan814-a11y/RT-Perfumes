import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { CollectionEditorialPage } from "@/components/CollectionEditorialPage";

export const metadata: Metadata = {
  title: "For Him",
  description: "Explore the RT Perfumes men's collection and enquire for current sizes, pricing and availability.",
};

export default function HimPage() {
  return (
    <PageWrapper>
      <CollectionEditorialPage
        collection="him"
        title="For him"
        subtitle="A distinctive signature for the moments that matter."
        image="/images/day-by-remvella.avif"
      />
    </PageWrapper>
  );
}
