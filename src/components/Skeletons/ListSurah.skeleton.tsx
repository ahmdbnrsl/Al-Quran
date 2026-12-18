export default function ListSurahSkeleton() {
    return (
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-hairline bg-surface px-4 py-3.5">
            <div className="flex items-center gap-3.5 min-w-0 flex-1">
                <div className="skeleton-block h-10 w-10 rounded-xl shrink-0" />
                <div className="space-y-2 flex-1">
                    <div className="skeleton-block h-3.5 w-28" />
                    <div className="skeleton-block h-3 w-24" />
                    <div className="skeleton-block h-2.5 w-20" />
                </div>
            </div>
            <div className="skeleton-block h-7 w-16 shrink-0" />
        </div>
    );
}