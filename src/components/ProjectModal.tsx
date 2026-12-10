import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import type { Project } from "@/data/projects";

type Props = { project: Project; onClose: () => void };

const Block = ({ title, text }: { title: string; text: string }) => (
  <div>
    <h4 className="font-display text-xl">{title}</h4>
    <p className="mt-2 leading-relaxed text-muted">{text}</p>
  </div>
);

export default function ProjectModal({ project: p, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/40 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={p.title}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 60, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[2rem] border border-line bg-bg shadow-soft sm:rounded-[2rem]"
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close project details"
          className="sticky right-4 top-4 z-10 float-right mr-4 mt-4 grid h-10 w-10 place-items-center rounded-full border border-line bg-surface transition hover:text-rose"
        >
          <X size={18} />
        </button>

        <div className="space-y-9 p-6 sm:p-10">
          <header>
            <p className="text-sm text-muted">{p.role}, {p.duration}</p>
            <h3 className="mt-2 text-3xl sm:text-4xl">{p.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-muted">{p.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.technologies.map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
          </header>

          {p.gallery && (
            <div className="space-y-6">
              {p.gallery.map((g) => (
                <div key={g.title}>
                  <h4 className="mb-3 font-display text-xl">{g.title}</h4>
                  <div className={`grid gap-3 ${g.images.length > 1 ? "sm:grid-cols-2" : ""}`}>
                    {g.images.map((img) => (
                      <img key={img.src} src={img.src} alt={img.alt} loading="lazy" className="w-full rounded-2xl border border-line object-cover" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="grid gap-7 sm:grid-cols-2">
            <Block title="The challenge" text={p.challenge} />
            <Block title="What I built" text={p.solution} />
          </div>
          <Block title="The result" text={p.outcome} />

          <div>
            <h4 className="font-display text-xl">Key features</h4>
            <ul className="mt-3 grid gap-x-8 gap-y-2 text-muted sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {(p.links?.length || p.liveUrl) && (
            <div className="flex flex-wrap gap-3">
              {p.links?.map((l, i) => (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={i === 0 ? "btn btn-primary" : "btn btn-ghost"}>
                  <Github size={17} /> {l.label}
                </a>
              ))}
              {p.liveUrl && (
                <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <ExternalLink size={17} /> Live demo
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
