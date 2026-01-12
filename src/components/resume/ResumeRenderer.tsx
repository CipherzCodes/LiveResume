import ProfileSection from "./ProfileSection";
import ExperienceSection from "./ExperienceSection";
import SkillsSection from "./SkillsSection";

export default function ResumeRenderer({
  data,
}: {
  data?: any;
}) {
  return (
    <div className="resume-content space-y-14">
      <ProfileSection data={data?.profile} />
      <ExperienceSection data={data?.experience} />
      <SkillsSection data={data?.skills} />
    </div>
  );
}
