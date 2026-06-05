export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
};

export const projects: Project[] = [
  {
    slug: "demand-forecasting",
    title: "demand forecasting",
 
    description: "AI-based dashboard using Flask and ML<p>Hello</p>",
    image: "/projects/analyzing-business-chart.jpg",
  },
  {
    slug: "hiv-aids-prediction-system",
    title: "HIV/AIDS Prediction System",
    description: "ML system for health risk analysis",
    image: "/projects/hiv.jpg",
  },
  {
    slug: "portfolio-website",
    title: "Portfolio Website",
    description: "Personal website using Next.js<p>hello</p>",
    image: "/projects/portfolio.jpg",
  },
];

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug) || null;
}
