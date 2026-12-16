import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "UNIFLOW",
    link: "https://uniflowapp.xyz",
    description: "A university coordination platform with an administrative web portal and a React Native mobile application. Some target workflows remain in development.",
    tags: ["Next.js", "React Native", "Expo", "TypeScript", "Supabase"],
    image: "/uniflow.png",
    role: "Web and mobile development",
  },
  {
    title: "MIFI MANAGER",
    comingSoon: true,
    description: "An early-stage mobile application concept for managing MiFi devices.",
    tags: ["React Native", "Expo", "TypeScript"],
    role: "Mobile development",
  },
  {
    title: "FILMRITZ",
    link: "https://filmritz.vercel.app",
    description: "A Vue-based movie discovery application using TMDB data, with browsing and title-detail experiences.",
    tags: ["Vue.js", "TypeScript", "Tailwind CSS", "TMDB API"],
    image: "/filmritz.png",
    role: "Frontend development",
  },
];

export default function ProjectGrid() {
  return (
    <div className="grid gap-8">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.title}
          index={index}
          number={`0${index + 1}`}
          title={project.title}
          description={project.description}
          tags={project.tags}
          link={project.link}
          image={project.image || ""}
          comingSoon={"comingSoon" in project ? project.comingSoon : undefined}
          role={"role" in project ? project.role : undefined}
        />
      ))}
    </div>
  );
}
