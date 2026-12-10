import { Code2, Globe, Layers, Server } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const interests = [
  { icon: Layers, tint: "bg-rose-soft", title: "Full-stack development", text: "Taking a feature from the database to the screen." },
  { icon: Server, tint: "bg-lilac", title: "Backend development", text: "APIs, authentication and business logic." },
  { icon: Globe, tint: "bg-sage", title: "Web applications", text: "Practical products that people can use easily." },
  { icon: Code2, tint: "bg-rose-soft", title: "Software engineering", text: "Clean, maintainable and well-organised code." },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHeading title="About me" />

        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="space-y-6 text-lg leading-relaxed text-muted">
            <p>
              I'm an Information Technology Engineering student at Damascus University, graduating in 2027, with a
              focus on full-stack and back-end development. I like building web applications that are practical, scalable
              and easy to use.
            </p>
            <p>
              I work mostly with Laravel, PHP, MySQL and React, and I also use ASP.NET and C#. I completed a
              three-month full-stack development training at the Student Empowerment and Entrepreneurship Center, working
              with ASP.NET on the back end and React on the front end.
            </p>
            <p>
              I'm open to backend development opportunities, freelance projects and software engineering collaborations.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h3 className="mb-2 text-2xl">What I'm interested in</h3>
            <ul className="divide-y divide-line">
              {interests.map(({ icon: Icon, tint, title, text }) => (
                <li key={title} className="flex gap-4 py-5">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tint} text-ink/80`}>
                    <Icon size={18} />
                  </span>
                  <div>
                    <h4 className="font-display text-lg">{title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
