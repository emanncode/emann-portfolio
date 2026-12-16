import ExperienceCard from "./ExperienceCard";

const experiences = [
  {
    year: "16 Apr 2025 — 19 Dec 2025",
    role: "Frontend Developer Intern",
    company: "Thegigs.co",
    description:
      "Remote frontend internship focused on building and refining web interfaces.",
  },
  {
    year: "Dec 2025 — Present",
    role: "Frontend Developer Intern",
    company: "Rouvoo",
    description:
      "Remote frontend work using React, Tailwind CSS, and Figma-based implementation.",
  },
];

export default function ExperienceTimeline() {
  return (
    <div className="relative">
      <div className="flex flex-col">
        {experiences.map((experience, index) => (
          <ExperienceCard
            key={experience.company}
            {...experience}
            delay={index * 0.08}
          />
        ))}
      </div>
    </div>
  );
}
