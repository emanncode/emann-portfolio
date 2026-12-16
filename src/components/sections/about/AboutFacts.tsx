import Reveal from "@/components/ui/reveal/Reveal";
import FactRow from "./FactRow";

export default function AboutFacts() {
  return (
    <Reveal delay={0.2}>
      <div className="space-y-0">
        <FactRow label="Availability" value="Open to junior roles, internships & scoped paid projects" />
        <FactRow label="Location" value="Lagos, Nigeria" />
        <FactRow label="Web" value="React · Next.js · Vue · TypeScript" />
        <FactRow label="Mobile" value="React Native · Expo" />
        <FactRow label="Backend & Data" value="Go · PHP · SQL · MySQL · Supabase" />
        <FactRow label="Focus" value="Web, mobile & product engineering" />
        <FactRow label="Interests" value="Music · Product building" />
      </div>
    </Reveal>
  );
}
