"use client";

import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "@/lib/profile";

type Profile = {
  id: string;
  name: string;
  title: string;
  summary: string;
};

export default function ProfileEditor() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getProfile().then(setProfile);
  }, []);

  const save = async (field: keyof Profile, value: string) => {
    if (!profile) return;
    setSaving(true);
    setProfile({ ...profile, [field]: value });
    await updateProfile({ [field]: value });
    setSaving(false);
  };

  if (!profile) {
    return <p className="text-sm text-muted">Loading profile…</p>;
  }

  return (
    <section className="space-y-6 max-w-xl">
      <input
        defaultValue={profile.name}
        onBlur={(e) => save("name", e.target.value)}
        className="w-full text-3xl font-semibold bg-transparent border-b border-border focus:border-black focus:outline-none transition"
      />

      <input
        defaultValue={profile.title}
        onBlur={(e) => save("title", e.target.value)}
        className="w-full text-lg text-muted bg-transparent border-b border-border focus:border-black focus:outline-none transition"
      />

      <textarea
        defaultValue={profile.summary}
        onBlur={(e) => save("summary", e.target.value)}
        rows={4}
        className="w-full text-base leading-relaxed bg-white border border-border rounded-lg p-3 focus:border-black focus:outline-none transition"
      />

      {saving && (
        <p className="text-xs text-muted animate-fade-in">✓ Saved</p>
      )}
    </section>
  );
}
