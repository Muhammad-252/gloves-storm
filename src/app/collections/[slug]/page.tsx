import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NicheLandingPage from "@/components/landing/NicheLandingPage";
import { COLLECTION_PAGES, COLLECTIONS_HUB, getCollection } from "@/lib/data/productTypes";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

const SITE = "https://www.glovesstorm.com";

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return COLLECTION_PAGES.map((t) => ({ slug: t.id }));
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const type = getCollection(slug);
  if (!type?.page) return {};
  const url = `${SITE}/collections/${type.id}`;
  return {
    title: type.page.title,
    description: type.page.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${type.page.title} | Gloves Storm`,
      description: type.page.description,
      url,
      siteName: "Gloves Storm",
      type: "website",
      locale: "en_US",
      images: [{ url: `${SITE}/images/og-default.jpg`, width: 1200, height: 630, alt: type.page.config.h1 }],
    },
    twitter: { card: "summary_large_image", title: `${type.page.title} | Gloves Storm`, description: type.page.description },
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const type = getCollection(slug);
  if (!type?.page) notFound();
  return (
    <NicheLandingPage
      config={{
        ...type.page.config,
        productSlugs: type.productSlugs,
        path: `/collections/${type.id}`,
        breadcrumbParent: COLLECTIONS_HUB,
      }}
    />
  );
}
