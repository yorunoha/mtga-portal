export default function Loading() {
    return (
        <main className="p-10 max-w-3xl mx-auto space-y-8 animate-pulse">
            <div className="border-b pb-6 space-y-4">
                <div className="h-10 bg-gray-200 rounded w-3/4"></div>
                <div className="h-6 bg-gray-200 rounded w-1/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
            <div className="space-y-4">
                <div className="h-6 bg-gray-200 rounded w-1/3"></div>
                <div className="h-24 bg-gray-200 rounded w-full"></div>
            </div>
        </main>
    );
}
