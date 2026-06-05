import TextSlideshow from "@/components/TextSlideshow";
import Image from "next/image";

export default function Home() {
  const slides = [
    "NEXT JS",
    "AI/ML with Python",
    "MERN stack Development",
    "modern website development",
    "structure and non structured databases",
  ];

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 animate-gradient"></div>

      {/* Floating Orbs for Visual Interest */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float delay-300"></div>

      {/* Main Content */}
      <div className="relative z-10 p-10 text-center max-w-5xl mx-auto">
        {/* Animated Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-foreground mb-6 animate-fade-in-up">
          Hi, I am{" "}
          <span className="gradient-text-blue animate-gradient">
            Rahul Hazarika
          </span>
        </h1>

        {/* Subtitle with Delay */}
        <p className="mt-6 text-xl md:text-2xl text-foreground/80 animate-fade-in-up delay-200">
          Aspiring Full Stack Developer | Next.js Learner
        </p>

        {/* Skills Section */}
        <div className="mt-12 animate-fade-in-up delay-300">
          <h3 className="text-2xl font-semibold mb-4 text-foreground/90">
            I am skilled in
          </h3>
          <TextSlideshow slides={slides} />
        </div>

        {/* CTA Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up delay-400">
          <a
            href="/projects"
            className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold shadow-lg hover-lift hover-glow transition-all"
          >
            View My Work
          </a>
          <a
            href="/contact"
            className="px-8 py-4 bg-card border-2 border-border text-foreground rounded-lg font-semibold hover-scale transition-all"
          >
            Get In Touch
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 animate-bounce-slow">
          <svg
            className="w-6 h-6 mx-auto text-foreground/50"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    
    </main>
    
   
  );
}
