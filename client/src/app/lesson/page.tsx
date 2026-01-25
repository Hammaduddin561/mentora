import { LessonExperience } from "@/components/LessonExperience";

export default function LessonPage() {
  return (
    <LessonExperience
      backHref="/topics"
      backLabel="Back"
      title="Introduction to Motion"
      badgeText="Physics • Chapter 1"
    />
  );
}
