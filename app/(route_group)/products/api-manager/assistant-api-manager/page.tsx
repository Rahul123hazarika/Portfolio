import Link from "next/link";

export default function AssistantApiManagerPage() {
    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-6">Assistant API Manager</h1>
            <div className="flex flex-col gap-4">
                <Link
                    href="/products/api-manager/assistant-api-manager/page1"
                    className="p-4 border rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                    Page 1
                </Link>
                <Link
                    href="/products/api-manager/assistant-api-manager/page2"
                    className="p-4 border rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                    Page 2
                </Link>
                <Link
                    href="/products/api-manager/assistant-api-manager/page3"
                    className="p-4 border rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                    Page 3
                </Link>
            </div>
        </div>
    );
}
