import BookingForm from "@/components/Freelance/BookingForm";

export default function FreelancingPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 bg-clip-text from-blue-600 to-purple-600">
                        Let's Build Something Amazing
                    </h1>
                    <p className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
                        I'm available for freelance projects. Whether you need a stunning website,
                        a powerful web application, or technical consulting, I'm here to help bring
                        your vision to life.
                    </p>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
                        What I Offer
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Service Card 1 */}
                        <div className="bg-card rounded-xl p-8 shadow-lg border border-border hover-lift hover-glow transition-all group">
                            <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <svg
                                    className="w-8 h-8 text-primary"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3">
                                Web Development
                            </h3>
                            <p className="text-foreground/70">
                                Modern, responsive websites built with the latest technologies like React, Next.js, and Tailwind CSS.
                            </p>
                        </div>

                        {/* Service Card 2 */}
                        <div className="bg-card rounded-xl p-8 shadow-lg border border-border hover-lift hover-glow transition-all group">
                            <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <svg
                                    className="w-8 h-8 text-purple-600 dark:text-purple-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3">
                                Mobile App Development
                            </h3>
                            <p className="text-foreground/70">
                                Cross-platform mobile applications that deliver native-like performance and user experience.
                            </p>
                        </div>

                        {/* Service Card 3 */}
                        <div className="bg-card rounded-xl p-8 shadow-lg border border-border hover-lift hover-glow transition-all group">
                            <div className="w-14 h-14 bg-pink-100 dark:bg-pink-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <svg
                                    className="w-8 h-8 text-pink-600 dark:text-pink-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3">
                                UI/UX Design
                            </h3>
                            <p className="text-foreground/70">
                                Beautiful, intuitive interfaces that prioritize user experience and accessibility.
                            </p>
                        </div>

                        {/* Service Card 4 */}
                        <div className="bg-card rounded-xl p-8 shadow-lg border border-border hover-lift hover-glow transition-all group">
                            <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <svg
                                    className="w-8 h-8 text-blue-600 dark:text-blue-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3">
                                API Development
                            </h3>
                            <p className="text-foreground/70">
                                Robust and scalable backend solutions with RESTful APIs and database integration.
                            </p>
                        </div>

                        {/* Service Card 5 */}
                        <div className="bg-card rounded-xl p-8 shadow-lg border border-border hover-lift hover-glow transition-all group">
                            <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <svg
                                    className="w-8 h-8 text-green-600 dark:text-green-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M13 10V3L4 14h7v7l9-11h-7z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3">
                                Performance Optimization
                            </h3>
                            <p className="text-foreground/70">
                                Speed up your existing applications with code optimization and best practices.
                            </p>
                        </div>

                        {/* Service Card 6 */}
                        <div className="bg-card rounded-xl p-8 shadow-lg border border-border hover-lift hover-glow transition-all group">
                            <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <svg
                                    className="w-8 h-8 text-orange-600 dark:text-orange-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3">
                                Technical Consulting
                            </h3>
                            <p className="text-foreground/70">
                                Expert guidance on technology stack selection, architecture design, and best practices.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Booking Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Ready to Start Your Project?
                        </h2>
                        <p className="text-lg text-foreground/70">
                            Fill out the form below and I'll get back to you within 24 hours.
                        </p>
                    </div>
                    <BookingForm />
                </div>
            </section>

            {/* Why Work With Me Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
                        Why Work With Me?
                    </h2>
                    <div className="space-y-6">
                        <div className="flex gap-4 items-start">
                            <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center">
                                <svg
                                    className="w-5 h-5 text-indigo-600 dark:text-indigo-400"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-foreground mb-1">
                                    Clear Communication
                                </h3>
                                <p className="text-foreground/70">
                                    Regular updates and transparent communication throughout the project lifecycle.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center">
                                <svg
                                    className="w-5 h-5 text-indigo-600 dark:text-indigo-400"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-foreground mb-1">
                                    Quality Code
                                </h3>
                                <p className="text-foreground/70">
                                    Clean, maintainable, and well-documented code following industry best practices.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center">
                                <svg
                                    className="w-5 h-5 text-indigo-600 dark:text-indigo-400"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-foreground mb-1">
                                    On-Time Delivery
                                </h3>
                                <p className="text-foreground/70">
                                    Committed to meeting deadlines and delivering projects on schedule.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center">
                                <svg
                                    className="w-5 h-5 text-indigo-600 dark:text-indigo-400"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-foreground mb-1">
                                    Post-Launch Support
                                </h3>
                                <p className="text-foreground/70">
                                    Continued support and maintenance after project completion to ensure smooth operation.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
