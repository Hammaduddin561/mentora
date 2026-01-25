import { LessonExperience } from "@/components/LessonExperience";

export default function CreatePersonaPage() {
  return (
    <LessonExperience
      backHref="/personas"
      backLabel="Back to Personas"
      title="Create Your Own Lesson"
      badgeText="Custom • Photo Avatar"
    />
  );
}
