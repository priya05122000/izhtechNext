// Server-rendered JSON-LD. Do not use next/script here: it injects the tag
// client-side, so crawlers reading the server HTML never see the schema.
export default function JsonLd({ id, data }: { id?: string; data: unknown }) {
    return (
        <script
            id={id}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(data).replace(/</g, "\\u003c"),
            }}
        />
    );
}
