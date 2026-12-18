import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NicheLandingPage from "@/components/landing/NicheLandingPage";
import { DECORATION_SERVICES, SERVICES_HUB, getDecorationService } from "@/lib/data/decorationServices";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

const SITE = "https://www.glovesstorm.com";

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return DECORATION_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getDecorationService(slug);
  if (!service) return {};
  const url = `${SITE}/services/${service.slug}`;
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${service.title} | Gloves Storm`,
      description: service.description,
      url,
      siteName: "Gloves Storm",
      type: "website",
      locale: "en_US",
      images: [{ url: `${SITE}/images/og-default.jpg`, width: 1200, height: 630, alt: service.config.h1 }],
    },
    twitter: { card: "summary_large_image", title: `${service.title} | Gloves Storm`, description: service.description },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getDecorationService(slug);
  if (!service) notFound();
  return (
    <NicheLandingPage
      config={{ ...service.config, path: `/services/${service.slug}`, breadcrumbParent: SERVICES_HUB }}
    />
  );
}
