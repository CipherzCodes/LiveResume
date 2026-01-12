"use client";

const templates = [
  { id: "editorial", label: "Editorial" },
  { id: "classic", label: "Classic PDF" },
  { id: "compact", label: "Compact" },
];

export default function TemplateSwitcher({
  value,
  onChange,
  className = "",
}: {
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <div className={`flex gap-3 ${className}`}>
      {templates.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`text-sm px-3 py-1 border ${
            value === t.id ? "border-black" : "border-border"
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
