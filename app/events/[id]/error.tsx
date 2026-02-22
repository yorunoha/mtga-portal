"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
            <h2 className="text-2xl font-bold text-red-600">エラーが発生しました</h2>
            <p className="text-gray-600">イベント情報の取得に失敗しました。</p>
            <div className="flex gap-4">
                <button
                    onClick={() => reset()}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    再試行
                </button>
                <Link href="/" className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
                    トップへ戻る
                </Link>
            </div>
        </main>
    );
}
