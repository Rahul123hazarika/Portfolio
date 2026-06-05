
type Props = {
    params: Promise<{ slug: string }>;
}

export default async function Page({ params }: Props) {
    const { slug } = await params;

    return (
        <div>
            <h1>HEY PLEASE ENTER A GOOD URL, OTHERWISE GO TO HOME SECTION AND KEEP EXPLORING</h1>
        </div>
    );
}
