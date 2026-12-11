import { motion, useScroll, useTransform } from "framer-motion";
import { Download, FolderOpen, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import portrait from "@/assets/profile.webp";

const ease = [0.22, 1, 0.36, 1] as const;
const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } };

const tags = [
  { label: "Laravel", className: "left-[-6%] top-[14%]", delay: "0s" },
  { label: "React", className: "right-[-4%] top-[40%]", delay: "-2.5s" },
  { label: "ASP.NET", className: "bottom-[10%] left-[-10%]", delay: "-4.5s" },
];

export default function Hero() {
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 700], [0, -36]);
  const blobShift = useTransform(scrollY, [0, 700], [0, 60]);

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
      <motion.div style={{ y: blobShift }} aria-hidden className="pointer-events-none absolute inset-0">
        <div className="animate-drift absolute -left-24 top-24 h-80 w-80 rounded-full bg-rose-soft blur-3xl" />
        <div className="animate-drift absolute -right-20 top-10 h-96 w-96 rounded-full bg-lilac blur-3xl [animation-delay:-6s]" />
        <div className="animate-drift absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-sage/70 blur-3xl [animation-delay:-3s]" />
      </motion.div>

      <div className="wrap relative grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-4 py-2 text-sm text-muted backdrop-blur">
            <span className="h-2.5 w-2.5 rounded-full bg-rose" />
            Damascus University, expected graduation 2027
          </motion.p>

          <motion.h1 variants={item} className="text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            {profile.name}
          </motion.h1>
          <motion.p variants={item} className="mt-4 font-display text-lg text-rose sm:text-xl">
            {profile.title.split(" | ").map((part, i) => (
              <span key={part}>
                {i > 0 && <span aria-hidden className="mx-2 text-rose/40">|</span>}
                <span className="inline-block">{part}</span>
              </span>
            ))}
          </motion.p>

          <motion.p variants={item} className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
            I build practical, scalable and user-friendly web applications with Laravel, React and ASP.NET, and I enjoy
            the back-end work that keeps them reliable: clean APIs, well-structured databases and clear business logic.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              <FolderOpen size={17} /> View My Projects
            </a>
            <a href="#contact" className="btn btn-ghost">
              <Mail size={17} /> Contact Me
            </a>
            <a href={`${import.meta.env.BASE_URL}CV_Esraa_Ghneem_NEW.pdf`} download className="btn btn-ghost">              <Download size={17} /> Download CV
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-7 flex gap-3">
            {[{ icon: Github, label: "GitHub", href: profile.github }, { icon: Linkedin, label: "LinkedIn", href: profile.linkedin }].map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/70 transition hover:-translate-y-1 hover:border-rose/50 hover:text-rose">
                <Icon size={19} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div style={{ y: lift }} className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: -5 }}
            transition={{ duration: 1.1, ease, delay: 0.2 }}
            className="arch absolute inset-0 translate-x-4 translate-y-4 bg-rose-soft"
            aria-hidden
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease, delay: 0.35 }}
            className="arch relative aspect-[4/5] overflow-hidden border border-line bg-surface shadow-soft"
          >
            <img src={portrait} alt="Portrait of Esraa Ghneem" className="h-full w-full object-cover object-top" width={900} height={1200} />
          </motion.div>

          {tags.map((t) => (
            <motion.span
              key={t.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1, duration: 0.6, ease }}
              className={`absolute ${t.className}`}
            >
              <span
                style={{ animationDelay: t.delay }}
                className="animate-float flex items-center gap-2 rounded-full border border-line bg-surface/85 px-4 py-2 text-sm font-medium shadow-soft backdrop-blur"
              >
                <span className="h-2 w-2 rounded-full bg-rose" />
                {t.label}
              </span>
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
