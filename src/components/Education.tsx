import { GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="wrap">
        <SectionHeading title="Education" />
        <Reveal>
          <div className="flex flex-col gap-6 rounded-[2rem] border border-line bg-surface p-8 shadow-soft sm:flex-row sm:items-center sm:p-10">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-rose-soft text-rose">
              <GraduationCap size={30} />
            </span>
            <div>
              <h3 className="text-2xl sm:text-3xl">Damascus University</h3>
              <p className="mt-1 text-lg text-muted">Faculty of Information Engineering</p>
              <p className="mt-3 text-lg">Information Technology Engineering</p>
              <p className="mt-1 text-muted">Expected graduation: 2027</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
