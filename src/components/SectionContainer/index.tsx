
export default function SectionContainer({
    children,
    className = "",
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <section className={`w-full max-w-[1280px] mx-auto px-4 min-[375px]:px-5 sm:px-6 lg:px-8 ${className}`}>
            {children}
        </section>
    );
}