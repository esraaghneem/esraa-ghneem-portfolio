import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { languages } from "@/data/languages";

export default function Languages() {
  return (
    <section id="languages" className="section">
      <div className="wrap">
        <SectionHeading title="Languages" />
        <Reveal>
          <dl className="grid divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {languages.map((l) => (
              <div key={l.name} className="py-7 sm:px-8 sm:first:pl-0">
                <dt className="font-display text-2xl">{l.name}</dt>
                <dd className="mt-1 text-muted">{l.level}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
