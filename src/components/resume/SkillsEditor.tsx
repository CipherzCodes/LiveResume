"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Skill = {
  id: string;
  name: string;
};

export default function SkillsEditor() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("skills")
      .select("*")
      .order("created_at", { ascending: true })
      .then(({ data }) => {
        setSkills(data || []);
        setLoading(false);
      });
  }, []);

  const updateSkill = async (id: string, value: string) => {
    setSkills((prev) =>
      prev.map((s) => (s.id === id ? { ...s, name: value } : s))
    );

    await supabase.from("skills").update({ name: value }).eq("id", id);
  };

  if (loading) return <p className="text-muted">Loading skills…</p>;

  return (
    <section className="space-y-6 max-w-xl">
      <h2 className="text-lg font-medium tracking-tight">
        Skills
      </h2>

      <ul className="grid grid-cols-2 gap-4">
        {skills.map((skill) => (
          <li key={skill.id}>
            <input
              defaultValue={skill.name}
              onBlur={(e) => updateSkill(skill.id, e.target.value)}
              className="w-full text-sm bg-transparent border-b border-border focus:border-black focus:outline-none transition"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
