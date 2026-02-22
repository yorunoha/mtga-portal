import { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import StatusBadge from "@/components/StatusBadge";
import { getEventStatus } from "@/utils/event-status";

type Props = {
    params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const resolvedParams = await params;
    const supabase = await createClient();

    const { data: event } = await supabase
        .from("events")
        .select("title, description")
        .eq("id", resolvedParams.id)
        .single();

    if (!event) return { title: "イベントが見つかりません | MTGA Portal" };

    return {
        title: `${event.title} | MTGA Event Portal`,
        description: event.description || "Magic: The Gathering Arenaのイベント詳細情報です。",
        openGraph: {
            title: `${event.title} | MTGA Event Portal`,
        },
    };
}

export default async function EventDetailPage({ params }: Props) {
    const resolvedParams = await params;
    const supabase = await createClient();

    const { data: event, error } = await supabase
        .from("events")
        .select("*")
        .eq("id", resolvedParams.id)
        .single();

    if (error || !event) {
        notFound();
    }

    const status = getEventStatus(event.start_time, event.end_time);

    return (
        <main className="p-10 max-w-3xl mx-auto space-y-8">
            <div className="border-b pb-6">
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-4xl font-bold">{event.title}</h1>
                    <StatusBadge status={status} />
                </div>
                <p className="text-gray-500 font-medium">{event.format} Format</p>
                <p className="text-sm mt-2 text-gray-600">
                    {new Date(event.start_time).toLocaleString()} 〜{" "}
                    {new Date(event.end_time).toLocaleString()}
                </p>
            </div>

            {event.description && (
                <section>
                    <h2 className="text-2xl font-semibold mb-3">イベント概要</h2>
                    <p className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                        {event.description}
                    </p>
                </section>
            )}

            {event.entry_fee && (
                <section>
                    <h2 className="text-2xl font-semibold mb-3">参加費</h2>
                    <div className="bg-gray-50 p-4 rounded-lg flex gap-4">
                        {Object.entries(event.entry_fee).map(([currency, amount]) => (
                            <div key={currency} className="flex items-center gap-2">
                                <span className="capitalize font-medium text-gray-700">{currency}:</span>
                                <span className="font-bold">{amount as React.ReactNode}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {event.rewards && (
                <section>
                    <h2 className="text-2xl font-semibold mb-3">報酬</h2>
                    <ul className="bg-gray-50 p-4 rounded-lg space-y-2">
                        {Object.entries(event.rewards).map(([wins, reward]) => (
                            <li key={wins} className="flex justify-between border-b last:border-0 pb-2 border-gray-200">
                                <span className="text-gray-600">{wins} 勝</span>
                                <span className="font-semibold">{reward as React.ReactNode}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </main>
    );
}
