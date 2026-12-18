export default function DescSurahSkeleton() {
    return (
        <div className="py-8 sm:py-10 border-b border-hairline flex flex-col items-center gap-3">
            <div className="skeleton-block h-10 w-36" />
            <div className="skeleton-block h-7 w-44" />
            <div className="skeleton-block h-4 w-32" />
            <div className="skeleton-block h-3.5 w-52" />
        </div>
    );
}