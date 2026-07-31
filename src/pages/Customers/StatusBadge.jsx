export default function StatusBadge({ status }) {

  const colors = {
    فعال:
      "bg-green-100 text-green-700",

    "نیاز به مراجعه":
      "bg-yellow-100 text-yellow-700",

    غیرفعال:
      "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`
      px-4
      py-2
      rounded-full
      text-xs
      font-bold
      ${colors[status]}
    `}
    >
      {status}
    </span>
  );
}