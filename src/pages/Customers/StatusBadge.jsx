export default function StatusBadge({ status }) {
  const colors = {
    فعال: "bg-[#E8EEE4] text-[#587E52]",
    "نیاز به مراجعه": "bg-[#F4ECDC] text-[#8C6B36]",
    غیرفعال: "bg-[#F5E2DE] text-[#9A4534]",
  };

  return (
    <span className={`px-4 py-2 rounded-full text-xs font-bold ${colors[status]}`}>
      {status}
    </span>
  );
}