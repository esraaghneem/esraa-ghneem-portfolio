import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Code2, Plus } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import ProjectModal from "./ProjectModal";
import { projects, type Project, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

const filters: ("All" | ProjectCategory)[] = ["All", "Full-stack", "Back end"];
const tints = ["bg-rose-soft", "bg-lilac", "bg-sage"];

function Card({ p, index, onOpen }: { p: Project; index: number; onOpen: () => void }) {
  const featured = index === 0;
  return (
    <Reveal delay={(index % 2) * 0.08} className={featured ? "md:col-span-2" : ""}>
      <button
        onClick={onOpen}
        aria-label={`Open details for ${p.title}`}
        className={cn(
          "group grid h-full w-full overflow-hidden rounded-[1.75rem] border border-line bg-surface text-left shadow-soft transition duration-500 hover:-translate-y-1.5 hover:border-rose/40",
          featured && "md:grid-cols-[1.05fr_0.95fr]"
        )}
      >
        <div className={cn("relative overflow-hidden", p.cover ? "bg-rose-soft" : tints[index % tints.length], featured ? "min-h-[16rem]" : "h-48")}>
          {p.cover ? (
            <img src={p.cover} alt="" loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
          ) : (
            <div className="grid h-full place-items-center">
              <Code2 size={44} className="text-rose/70 transition duration-500 group-hover:scale-110" />
            </div>
          )}
        </div>

        <div className="flex flex-col p-7 sm:p-8">
          <p className="text-sm text-muted">{p.category}, {p.role}</p>
          <h3 className="mt-2 text-2xl sm:text-[1.7rem]">{p.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {p.technologies.slice(0, 4).map((t) => <span key={t} className="chip">{t}</span>)}
          </div>
          <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-rose">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-rose-soft transition duration-300 group-hover:rotate-90">
              <Plus size={15} />
            </span>
            Read the case study
          </span>
        </div>
      </button>
    </Reveal>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const visible = projects.filter((p) => filter === "All" || p.category === filter);
  const close = useCallback(() => setSelected(null), []);

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHeading
          title="Selected projects"
          intro="Web applications and back-end systems I have built. Open a project to see the details, features and code."
        />
        <div role="tablist" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
              className={cn("rounded-full border px-5 py-2 text-sm font-medium transition",
                filter === f ? "border-rose bg-rose text-on-rose" : "border-line bg-surface text-muted hover:border-rose/50 hover:text-ink")}>
              {f}
            </button>
          ))}
        </div>
        <div key={filter} className="grid gap-6 md:grid-cols-2">
          {visible.map((p, i) => (
            <Card key={p.id} p={p} index={i} onOpen={() => setSelected(p)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal key={selected.id} project={selected} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
