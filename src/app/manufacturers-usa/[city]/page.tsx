import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NicheLandingPage from "@/components/landing/NicheLandingPage";
import { CITY_PAGES, USA_HUB, getCityPage } from "@/lib/data/usCities";
import LocalMarketFacts from "@/components/locations/LocalMarketFacts";
import { CITY_MARKETS } from "@/lib/data/localMarkets";

interface CityPageProps {
  params: Promise<{ city: string }>;
}

const SITE = "https://www.glovesstorm.com";

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return CITY_PAGES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { city } = await params;
  const page = getCityPage(city);
  if (!page) return {};
  const url = `${SITE}/manufacturers-usa/${page.slug}`;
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

export default async function CityPage({ params }: CityPageProps) {
  const { city } = await params;
  const page = getCityPage(city);
  if (!page) notFound();
  const market = CITY_MARKETS[page.slug];
  return (
    <NicheLandingPage
      config={{ ...page.config, path: `/manufacturers-usa/${page.slug}`, breadcrumbParent: USA_HUB }}
    >
      {market && <LocalMarketFacts market={market} />}
    </NicheLandingPage>
  );
}
