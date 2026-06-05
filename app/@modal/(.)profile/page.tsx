"use client";

import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function InterceptedProfile() {
    const router = useRouter();

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm" onClick={() => router.back()}>
            <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full overflow-hidden border-4 border-primary shadow-2xl animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
                <Image
                    src="/Media.jpg"
                    alt="Profile"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 300px, 500px"
                    priority
                />
                <button
                    onClick={() => router.back()}
                    className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 backdrop-blur-md transition-colors z-10"
                    aria-label="Close modal"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </div>
    );
}