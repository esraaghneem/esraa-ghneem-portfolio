import { Award, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { certificates } from "@/data/certificates";

export default function Certificates() {
  if (certificates.length === 0) return null;
  return (
    <section id="certificates" className="section bg-surface/50">
      <div className="wrap">
        <SectionHeading title="Certificates" />
        <div className="grid gap-5 sm:grid-cols-2">
          {certificates.map((c) => (
            <Reveal key={c.name}>
              <div className="flex h-full items-start gap-4 rounded-3xl border border-line bg-surface p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-rose-soft text-rose"><Award size={20} /></span>
                <div>
                  <h3 className="text-xl">{c.name}</h3>
                  <p className="mt-1 text-sm text-muted">{[c.issuer, c.year].filter(Boolean).join(", ")}</p>
                  {c.url && (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-rose">
                      View certificate <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
