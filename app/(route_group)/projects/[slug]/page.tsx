import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/lib/projects";
import { JSX } from "react";

// import project pages
import DemandForecasting from "../project-pages/DemandForecasting";
import HivAids from "../project-pages/HivAids";
import Portfolio from "../project-pages/Portfolio";

type Props = {
  params: Promise<{ slug: string }>;
};

// slug → page mapping
const projectPageMap: Record<string, JSX.Element> = {
  "demand-forecasting": <DemandForecasting />,
  "hiv-aids-prediction-system": <HivAids />,
  "portfolio-website": <Portfolio />,
};

export default async function Page({ params }: Props) {
  const { slug } = await params;

  // validate slug exists in data
  const project = getProjectBySlug(slug);
  if (!project) return notFound();

  // render specific page
  const PageComponent = projectPageMap[slug];
  if (!PageComponent) return notFound();

  return PageComponent;
}
//  static generation still works
export function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}
