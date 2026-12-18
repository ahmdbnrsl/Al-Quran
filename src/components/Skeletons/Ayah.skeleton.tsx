export default function AyahSkeleton() {
    return (
        <div className="border-b border-hairline py-7 sm:py-9 space-y-5">
            <div className="flex items-center justify-between">
                <div className="skeleton-block h-6 w-12" />
                <div className="flex items-center gap-2">
                    <div className="skeleton-block h-7 w-16" />
                    <div className="skeleton-block h-7 w-7" />
                    <div className="skeleton-block h-7 w-7" />
                </div>
            </div>
            <div className="flex flex-col items-end gap-3">
                <div className="skeleton-block h-8 w-full max-w-xl" />
                <div className="skeleton-block h-8 w-3/4 max-w-md" />
            </div>
            <div className="space-y-2.5 pt-1">
                <div className="skeleton-block h-4 w-5/6" />
                <div className="skeleton-block h-4 w-full" />
                <div className="skeleton-block h-4 w-2/3" />
            </div>
        </div>
    );
}