"use client";

import { useEffect, useState } from "react";
import { getSkills } from "@/lib/skills";

type Skill = { name: string };

export default function SkillsSection({
  data,
}: {
  data?: {
    primary?: string[];
    secondary?: string[];
    tools?: string[];
  };
}) {
  const [skills, setSkills] = useState<Skill[]>([]);

  useEffect(() => {
    if (!data) {
      getSkills().then((s) =>
        setSkills(s.map((x) => ({ name: x.name })))
      );
    }
  }, [data]);

  const finalSkills = data
    ? [
        ...(data.primary || []),
        ...(data.secondary || []),
        ...(data.tools || []),
      ].map((name) => ({ name }))
    : skills;

  return (
    <section>
      <h2 className="text-xl font-semibold mb-6">Skills</h2>

      <ul className="grid grid-cols-2 gap-x-8 gap-y-2 max-w-xl">
        {finalSkills.map((skill, idx) => (
          <li key={idx} className="text-sm leading-relaxed">
            {skill.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
