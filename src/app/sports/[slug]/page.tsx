import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NicheLandingPage from "@/components/landing/NicheLandingPage";
import { SPORT_PAGES, SPORTS_HUB, getSportPage } from "@/lib/data/sportsUniforms";

interface SportPageProps {
  params: Promise<{ slug: string }>;
}

const SITE = "https://www.glovesstorm.com";

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return SPORT_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: SportPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getSportPage(slug);
  if (!page) return {};
  const url = `${SITE}/sports/${page.slug}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${page.title} | Gloves Storm`,
      description: page.description,
      url,
      siteName: "Gloves Storm",
      type: "website",
      locale: "en_US",
      images: [{ url: `${SITE}/images/og-default.jpg`, width: 1200, height: 630, alt: page.config.h1 }],
    },
    twitter: { card: "summary_large_image", title: `${page.title} | Gloves Storm`, description: page.description },
  };
}

export default async function SportPage({ params }: SportPageProps) {
  const { slug } = await params;
  const page = getSportPage(slug);
  if (!page) notFound();
  return (
    <NicheLandingPage
      config={{ ...page.config, path: `/sports/${page.slug}`, breadcrumbParent: SPORTS_HUB }}
    />
  );
}
