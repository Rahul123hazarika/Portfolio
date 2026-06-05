import ProjectLayout from "@/components/ProjectLayout";

export default function Portfolio() {
  return (
    <ProjectLayout
      title="Personal Portfolio Website"
      description="A modern and responsive personal portfolio built using Next.js to showcase projects, skills, and contact information."
      imageSrc="/projects/portfolio.jpg"
      imageAlt="Personal Portfolio Website"
      techStack={["Next.js", "React", "Tailwind CSS", "TypeScript", "Framer Motion"]}
      features={[
        "Responsive design for all devices",
        "Next.js App Router for optimal performance",
        "SEO-friendly architecture",
        "Dynamic project routing",
        "Integrated contact form and interactive UI"
      ]}
      longDescription="This personal portfolio website serves as a comprehensive showcase of my skills, projects, and professional journey. Built with the latest Next.js 14+ features, it utilizes the App Router for seamless navigation and server-side rendering. The design is crafted with Tailwind CSS for a modern aesthetic, ensuring a great user experience across desktops, tablets, and mobile devices."
      repoLink="https://github.com/yourusername/portfolio"
    />
  );
}
