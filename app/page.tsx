import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";
import { getEventStatus } from "@/utils/event-status";

export default async function Home() {
  const today = new Date();
  const startOfDay = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  ).toISOString();

  const endOfDay = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() + 1
  ).toISOString();

  const supabase = await createClient();

  const { data: events, error } = await supabase
    .from("events")
    .select("*")
    .order("start_time", { ascending: true });

  return (
    <main className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">MTGA Event Portal</h1>

      {error && (
        <p className="text-red-500">エラー: {error.message}</p>
      )}

      <div className="space-y-4">
        {events?.map((event) => (
          <Link
            href={`/events/${event.id}`}
            key={event.id}
            className="block border rounded-lg p-4 shadow-sm bg-white hover:border-blue-500 hover:shadow-md transition-all"
          >
            <h2 className="text-xl font-semibold">{event.title}</h2>
            <p className="text-sm text-gray-500">{event.format}</p>
            <p className="text-sm mt-2">
              {new Date(event.start_time).toLocaleString()} 〜{" "}
              {new Date(event.end_time).toLocaleString()}
            </p>

            <StatusBadge
              status={getEventStatus(event.start_time, event.end_time)}
            />
          </Link>
        ))}
      </div>
    </main>
  );
}