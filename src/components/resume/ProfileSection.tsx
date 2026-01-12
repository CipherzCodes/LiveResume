"use client";

import { useEffect, useState } from "react";
import { getProfile } from "@/lib/profile";

type Profile = {
  name: string;
  title: string;
  summary: string;
};

export default function ProfileSection({
  data,
}: {
  data?: Profile;
}) {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    if (!data) {
      getProfile().then(setProfile).catch(() => {});
    }
  }, [data]);

  const finalProfile = data ?? profile;

  if (!finalProfile) {
    return <p className="text-sm text-muted">Loading profile…</p>;
  }

  return (
    <section className="space-y-4 max-w-xl">
      <h1 className="text-4xl font-semibold tracking-tight">
        {finalProfile.name}
      </h1>

      <p className="text-lg text-muted">
        {finalProfile.title}
      </p>

      <p className="text-base leading-relaxed">
        {finalProfile.summary}
      </p>
    </section>
  );
}
