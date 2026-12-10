import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { GraduationCap, Laptop } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { experiences } from "@/data/experiences";

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 65%"] });
  const grow = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="experience" className="section bg-surface/50">
      <div className="wrap">
        <SectionHeading
          title="Experience and training"
          intro="Training and hands-on development work."
        />

        <ol ref={ref} className="relative ml-4 space-y-14 border-l border-line pl-10 sm:ml-6 sm:pl-14">
          <motion.span aria-hidden style={{ scaleY: grow }} className="absolute -left-px top-0 h-full w-0.5 origin-top bg-rose" />

          {experiences.map((e) => {
            const Icon = e.kind === "Training" ? GraduationCap : Laptop;
            return (
              <li key={e.role + e.org} className="relative">
                <span className="absolute -left-[3.3rem] top-1 grid h-9 w-9 place-items-center rounded-full border border-line bg-bg text-rose sm:-left-[4.3rem]">
                  <Icon size={17} />
                </span>
                <Reveal>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="text-2xl sm:text-3xl">{e.role}</h3>
                    <span className="chip">{e.kind}</span>
                  </div>
                  <p className="mt-2 text-muted">
                    {e.org}
                    {e.orgAr && (
                      <>
                        {" ("}
                        <span lang="ar" dir="rtl">{e.orgAr}</span>
                        {")"}
                      </>
                    )}
                    {[e.period, e.location].filter(Boolean).map((x) => `, ${x}`).join("")}
                  </p>
                  <p className="mt-4 max-w-2xl text-lg leading-relaxed">{e.summary}</p>
                  {e.tech && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {e.tech.map((t) => <span key={t} className="chip">{t}</span>)}
                    </div>
                  )}
                  {e.highlights && (
                  <ul className="mt-5 max-w-2xl space-y-2.5 text-muted">
                    {e.highlights.map((h) => (
                      <li key={h} className="flex gap-3 leading-relaxed">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
