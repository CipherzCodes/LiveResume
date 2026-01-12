"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

import ProfileEditor from "@/components/resume/ProfileEditor";
import SkillsEditor from "@/components/resume/SkillsEditor";
import ExperienceEditor from "@/components/resume/ExperienceEditor";
import LogoutButton from "@/components/ui/LogoutButton";
import AnimateIn from "@/components/ui/AnimateIn";

export default function EditPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;

      if (!data.session) {
        router.replace("/login");
      } else {
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
    };
  }, [router]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center text-sm text-muted">
        Checking session…
      </main>
    );
  }

  return (
    <main className="space-y-16">
      {/* Editors */}
      <section className="space-y-10 border-t border-border pt-12">
        <AnimateIn>
         <ProfileEditor />
        </AnimateIn>
      </section>

      <section className="space-y-10 border-t border-border pt-12">
        <AnimateIn delay={0.05}>
          <ExperienceEditor />
        </AnimateIn>
      </section>

      <section className="space-y-10 border-t border-border pt-12">
        <AnimateIn delay={0.1}>
          <SkillsEditor />
        </AnimateIn>
      </section>
    </main>
  );
}
