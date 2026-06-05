import Image from "next/image";
import { FC } from "react";

type Props = {
  title: string;
  description: string;
  image: string;
};

export default function ProjectCard({ title, description, image }: Props) {
  return (
    <div className="border border-border bg-card rounded-lg overflow-hidden shadow hover-lift group transition-all duration-300">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-4">
        <h2 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
          {title}
        </h2>
        <p className="text-sm mt-2 text-foreground/80">{description}</p>
      </div>
    </div>
  );
}
