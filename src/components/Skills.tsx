import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { skillCategories } from "@/data/skillCategories";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHeading
          title="Skills and tools"
          intro="The languages, frameworks and tools I work with."
        />

        <div className="divide-y divide-line border-y border-line">
          {skillCategories.map((c) => (
            <Reveal key={c.title}>
              <div className="grid gap-4 py-8 md:grid-cols-[16rem_1fr] md:gap-10">
                <h3 className="text-2xl">{c.title}</h3>
                <motion.ul
                  className="flex flex-wrap content-start gap-2.5"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-40px" }}
                  variants={{ show: { transition: { staggerChildren: 0.05 } } }}
                >
                  {c.skills.map((s) => (
                    <motion.li
                      key={s}
                      variants={{ hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1 } }}
                      whileHover={{ y: -3 }}
                      className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:border-rose/50 hover:text-rose"
                    >
                      {s}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
