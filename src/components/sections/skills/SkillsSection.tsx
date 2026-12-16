import Reveal from "@/components/ui/reveal/Reveal";
import SkillCategory from "./SkillCategory";
import Section from "@/components/layout/Section";
import SectionLabel from "@/components/ui/section-label/SectionLabel";

const skillGroups = [
  {
    title: "Web Development",
    skills: [
      { label: "React", highlighted: true },
      { label: "Next.js", highlighted: true },
      { label: "TypeScript", highlighted: true },
      { label: "Vue.js", highlighted: true },
      { label: "JavaScript" },
      { label: "Tailwind CSS" },
      { label: "HTML / CSS" },
    ],
  },
  {
    title: "Backend & Data",
    skills: [
      { label: "Go", highlighted: true },
      { label: "PHP", highlighted: true },
      { label: "SQL", highlighted: true },
      { label: "MySQL" },
      { label: "SQLite" },
      { label: "Supabase" },
      { label: "REST APIs" },
    ],
  },
  {
    title: "Mobile Development",
    skills: [
      { label: "React Native", highlighted: true },
      { label: "Expo", highlighted: true },
      { label: "Cross-platform apps" },
    ],
  },
  {
    title: "Engineering Practice",
    skills: [
      { label: "Component design" },
      { label: "API integration" },
      { label: "Database design" },
      { label: "Role-based access" },
      { label: "Offline workflows" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { label: "Git / GitHub" },
      { label: "Vercel" },
      { label: "Figma" },
      { label: "VS Code" },
    ],
  },
];

export default function SkillsSection() {
  return (
    <Section id="skills">
      <Reveal>
        <SectionLabel number="03" title="Stack" />
      </Reveal>

      <Reveal delay={0.1}>
        <h2 className="mb-16 font-display text-[clamp(3.2rem,7vw,6rem)] leading-[0.88] tracking-[-0.04em]">
          TECH
          <br />
          STACK
        </h2>
      </Reveal>

      <div className="grid gap-14 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group, index) => (
          <SkillCategory
            key={group.title}
            title={group.title}
            skills={group.skills}
            delay={index * 0.06}
          />
        ))}
      </div>
    </Section>
  );
}
