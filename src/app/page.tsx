import ProfileSection from "@/components/resume/ProfileSection";
import ExperienceSection from "@/components/resume/ExperienceSection";
import SkillsSection from "@/components/resume/SkillsSection";

export default function ResumePage() {
  return (
    <main className="space-y-16">
      <ProfileSection />
      <ExperienceSection />
      <SkillsSection />
    </main>
  );
}
