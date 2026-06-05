import Image from "next/image";
import Link from "next/link";

interface ProjectLayoutProps {
    title: string;
    description: string;
    imageSrc: string;
    imageAlt: string;
    techStack: string[];
    features: string[];
    liveLink?: string;
    repoLink?: string;
    longDescription?: string;
}

// Inline SVG Icons
const ArrowLeftIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
);

const CheckCircleIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const ArrowTopRightOnSquareIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
);

const CodeBracketIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
);

export default function ProjectLayout({
    title,
    description,
    imageSrc,
    imageAlt,
    techStack,
    features,
    liveLink,
    repoLink,
    longDescription,
}: ProjectLayoutProps) {
    return (
        <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
            <div className="max-w-5xl mx-auto">
                {/* Back Navigation */}
                <div className="mb-8">
                    <Link
                        href="/projects"
                        className="inline-flex items-center text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
                    >
                        <ArrowLeftIcon className="w-4 h-4 mr-2" />
                        Back to Projects
                    </Link>
                </div>

                {/* Header Section */}
                <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight mb-4">
                        {title}
                    </h1>
                    <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
                        {description}
                    </p>
                </div>

                {/* Hero Image */}
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl mb-12 border border-border animate-in fade-in zoom-in-95 duration-1000 delay-150">
                    <Image
                        src={imageSrc}
                        alt={imageAlt}
                        fill
                        className="object-cover"
                        priority
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1000px"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                    {/* Main Content (Left Column) */}
                    <div className="lg:col-span-2 space-y-10">
                        {/* Overview / Long Description */}
                        <section>
                            <h2 className="text-2xl font-bold text-foreground mb-4">
                                Overview
                            </h2>
                            <div className="prose dark:prose-invert max-w-none text-foreground/80 leading-relaxed">
                                {longDescription ? (
                                    <p>{longDescription}</p>
                                ) : (
                                    <p>{description}</p>
                                )}
                            </div>
                        </section>

                        {/* Features */}
                        <section>
                            <h2 className="text-2xl font-bold text-foreground mb-6">
                                Key Features
                            </h2>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {features.map((feature, index) => (
                                    <li key={index} className="flex items-start">
                                        <CheckCircleIcon className="w-6 h-6 text-emerald-500 mr-3 flex-shrink-0 mt-0.5" />
                                        <span className="text-foreground">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>

                    {/* Sidebar (Right Column) */}
                    <div className="space-y-8">
                        {/* Action Buttons */}
                        <div className="flex flex-col gap-4">
                            {liveLink && (
                                <a
                                    href={liveLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center w-full px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all transform hover:scale-[1.02] shadow-lg"
                                >
                                    <ArrowTopRightOnSquareIcon className="w-5 h-5 mr-2" />
                                    View Live Demo
                                </a>
                            )}
                            {repoLink && (
                                <a
                                    href={repoLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center w-full px-6 py-3 bg-card text-foreground border border-border font-semibold rounded-lg hover:bg-secondary transition-all transform hover:scale-[1.02] shadow-sm"
                                >
                                    <CodeBracketIcon className="w-5 h-5 mr-2" />
                                    View Source Code
                                </a>
                            )}
                        </div>

                        {/* Tech Stack */}
                        <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
                            <h3 className="text-lg font-semibold text-foreground mb-4">
                                Technologies Used
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-3 py-1 bg-secondary text-foreground text-sm font-medium rounded-full"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
