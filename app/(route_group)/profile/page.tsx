import Image from "next/image";

export default function ProfilePage() {
    return (
        <div className="container mx-auto py-12 px-4 flex flex-col items-center">
            <h1 className="text-4xl font-bold mb-8">My Profile</h1>
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary shadow-xl">
                <Image
                    src="/Media.jpg"
                    alt="Profile"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 256px, 320px"
                    priority
                />
            </div>
            <div className="mt-8 text-center max-w-2xl">
                <p className="text-xl text-muted-foreground">
                    Welcome to my profile page. This is the full-page view of my profile photo.
                </p>
            </div>
        </div>
    );
}