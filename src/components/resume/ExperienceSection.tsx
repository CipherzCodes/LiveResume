"use client";

import { useEffect, useState } from "react";
import { getExperience } from "@/lib/experience";

type Experience = {
  company: string;
  role: string;
  period: string;
  description: string;
};

export default function ExperienceSection({
  data,
}: {
  data?: Experience[];
}) {
  const [items, setItems] = useState<Experience[]>([]);

  useEffect(() => {
    if (!data) {
      getExperience().then(setItems).catch(() => {});
    }
  }, [data]);

  const finalItems = data ?? items;

  if (!finalItems.length) {
    return (
      <section>
        <h2 className="text-xl font-semibold mb-6">Experience</h2>
        <p className="text-sm text-muted">Loading experience…</p>
      </section>
    );
  }

  return (
    <section>
      <h2 className="text-xl font-semibold mb-6">Experience</h2>

      <div className="space-y-10 max-w-xl">
        {finalItems.map((item, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex justify-between">
              <span className="font-medium">{item.company}</span>
              <span className="text-sm text-muted">{item.period}</span>
            </div>

            <p className="text-sm text-muted">{item.role}</p>

            <p className="text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
