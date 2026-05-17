import EmbeddableLCOE from "@/components/EmbeddableLCOE";

export default function LCOEEmbedPage({
    searchParams,
}: {
    searchParams: { theme?: string };
}) {
    const theme = searchParams.theme === "dark" ? "dark" : "light";

    return (
        <div
            className={`min-h-screen flex items-center justify-center p-4 ${theme === "dark" ? "bg-slate-900" : "bg-white"
                }`}
        >
            <EmbeddableLCOE theme={theme} showBranding={true} />
        </div>
    );
}
