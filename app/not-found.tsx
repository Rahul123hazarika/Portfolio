import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">Not Found</h2>
            <p className="text-lg text-foreground/70 mb-8">
                Could not find the requested resource.
            </p>
            <Link
                href="/"
                className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
            >
                Return Home
            </Link>
        </div>
    );
}
