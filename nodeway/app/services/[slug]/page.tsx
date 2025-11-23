// app/services/[slug]/page.tsx

import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SERVICES, getService } from "@/lib/services";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/Footer";
import ServiceDetail from "@/components/services/ServiceDetail";

/* ---------------------------------------------------------
   GENERATE STATIC PATHS
--------------------------------------------------------- */
export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

/* ---------------------------------------------------------
   METADATA
--------------------------------------------------------- */
type MetadataProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: MetadataProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {
      title: "Service not found | nodeway",
      description: "The service you are looking for does not exist.",
    };
  }

  const title = `${service.name} | Services | nodeway`;
  const description = service.tagline;
  const url = `/services/${service.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      siteName: "nodeway",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/* ---------------------------------------------------------
   PAGE COMPONENT
--------------------------------------------------------- */
type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return notFound();
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <ServiceDetail service={service} />
      <Footer />
    </div>
  );
}
