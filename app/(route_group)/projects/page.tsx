import ProjectCard from "@/components/ProjectCard";
import ImageCarousel from "@/components/ImageCarousel";
import Link from "next/link";
import { projects } from "@/lib/projects";

const images = projects.map((p) => p.image);

export default function ProjectsPage() {

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold text-center my-4">
        MY ALL PROJECT SAMPLES
      </h1>
      <ImageCarousel images={images} />
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <Link
            key={p.title}
            href={`/projects/${p.slug}`}
            className="block"
          >
            <ProjectCard
              title={p.title}
              description={p.description}
              image={p.image}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
