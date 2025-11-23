// app/workflows/[slug]/page.tsx

import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Navbar from "@/components/home/Navbar";
import Footer from "@/components/Footer";
import WorkflowDetail from "@/components/workflows/WorkflowDetail";
import { WORKFLOWS, getWorkflow } from "@/lib/workflows";

/* ---------------------------------------------------------
   STATIC PARAMS
--------------------------------------------------------- */
export function generateStaticParams() {
  return WORKFLOWS.map((wf) => ({ slug: wf.slug }));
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
  const wf = getWorkflow(slug);

  if (!wf) {
    return {
      title: "Workflow not found | nodeway",
      description: "The workflow you are looking for does not exist.",
    };
  }

  const title = `${wf.title} | Workflows | nodeway`;
  const description = wf.summary || "";
  const url = `/workflows/${wf.slug}`;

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

export default async function WorkflowDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const workflow = getWorkflow(slug);

  if (!workflow) {
    return notFound();
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <WorkflowDetail workflow={workflow} />
      <Footer />
    </div>
  );
}
