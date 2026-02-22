type Props = {
  status: string;
};

export default function StatusBadge({ status }: Props) {
  const color =
    status === "active"
      ? "bg-green-100 text-green-700"
      : status === "ended"
      ? "bg-gray-200 text-gray-600"
      : "bg-blue-100 text-blue-700";

  return (
    <span
      className={`inline-block mt-2 px-2 py-1 text-xs rounded ${color}`}
    >
      {status}
    </span>
  );
}