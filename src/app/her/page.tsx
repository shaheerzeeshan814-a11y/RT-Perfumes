import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { CollectionEditorialPage } from "@/components/CollectionEditorialPage";

export const metadata: Metadata = {
  title: "For Her",
  description: "Explore the RT Perfumes women's collection and enquire for current sizes, pricing and availability.",
};

export default function HerPage() {
  return (
    <PageWrapper>
      <CollectionEditorialPage
        collection="her"
        title="For her"
        subtitle="An expressive signature, composed with elegance."
        image="/images/coco-by-remvella.avif"
      />
    </PageWrapper>
  );
}
