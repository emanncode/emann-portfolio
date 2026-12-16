import Reveal from "@/components/ui/reveal/Reveal";

export default function AboutText() {
  return (
    <div className="space-y-7 text-[15px] leading-[1.9] text-white/55 md:text-base">
      <Reveal delay={0.1}>
        <p>
          I&apos;m Ifeoluwa Olajubaje (EmannCode), a software developer and
          Computer Science student. I build web and mobile applications with
          attention to usability, clear structure, and maintainable code.
        </p>
      </Reveal>

      <Reveal delay={0.2}>
        <p>
          My frontend work includes React, Next.js, Vue, and TypeScript. I also
          build mobile experiences with React Native and Expo, and work with
          backend APIs and data using Go, PHP, SQL, and Supabase.
        </p>
      </Reveal>

      <Reveal delay={0.3}>
        <p>
          I enjoy understanding the problem behind a product, making technical
          trade-offs explicit, and documenting what is implemented versus what
          is still being developed. Outside software, I enjoy music and
          exploring ideas for useful products.
        </p>
      </Reveal>
    </div>
  );
}
