"use client";

import { useEffect, useState } from "react";
import { getExperience, updateExperience } from "@/lib/experience";
import SavedIndicator from "@/components/ui/SavedIndicator";

type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
};

export default function ExperienceEditor() {
  const [items, setItems] = useState<Experience[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getExperience().then(setItems);
  }, []);

  const save = async (
    id: string,
    field: keyof Experience,
    value: string
  ) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );

    await updateExperience(id, { [field]: value });
    setSaved(true);
    setTimeout(() => setSaved(false), 1200);
  };

  return (
    <section className="space-y-10 max-w-xl">
      <h2 className="text-lg font-medium tracking-tight">
        Experience
      </h2>

      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-xl border border-border bg-white p-5 space-y-2 shadow-sm"
        >
          <input
            defaultValue={item.company}
            onBlur={(e) => save(item.id, "company", e.target.value)}
            className="w-full font-medium bg-transparent border-b border-border focus:border-black focus:outline-none transition"
          />

          <input
            defaultValue={item.role}
            onBlur={(e) => save(item.id, "role", e.target.value)}
            className="w-full text-sm text-muted bg-transparent border-b border-border focus:border-black focus:outline-none transition"
          />

          <input
            defaultValue={item.period}
            onBlur={(e) => save(item.id, "period", e.target.value)}
            className="w-full text-xs text-muted bg-transparent border-b border-border focus:border-black focus:outline-none transition"
          />

          <textarea
            defaultValue={item.description}
            onBlur={(e) => save(item.id, "description", e.target.value)}
            rows={3}
            className="w-full text-sm leading-relaxed bg-white border border-border rounded-lg p-3 focus:border-black focus:outline-none transition"
          />
        </div>
      ))}

      <SavedIndicator show={saved} />
    </section>
  );
}
