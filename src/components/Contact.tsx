import { useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { profile } from "@/data/profile";

const EMAIL = profile.email;
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined;

const info = [
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Location", value: profile.location },
];

const socials = [
  { icon: Github, label: "GitHub", href: profile.github },
  { icon: Linkedin, label: "LinkedIn", href: profile.linkedin },
];

type Status = "idle" | "sending" | "sent" | "error";
const empty = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<Status>("idle");

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const honeypot = (new FormData(e.currentTarget).get("_gotcha") as string) || "";
    if (honeypot) return;

    if (!FORMSPREE_ID) {
      const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      setForm(empty);
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setForm(empty);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <SectionHeading
          title="Contact me"
          intro="I'm open to backend development opportunities, freelance projects and software engineering collaborations. Send me a message and I'll reply as soon as I can."
        />

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="space-y-8">
            <ul className="space-y-5">
              {info.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-rose-soft text-rose">
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-muted">{label}</p>
                    {href ? (
                      <a href={href} className="break-words font-medium hover:text-rose">{value}</a>
                    ) : (
                      <p className="font-medium">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="grid h-12 w-12 place-items-center rounded-full border border-line bg-surface transition hover:-translate-y-1 hover:border-rose/50 hover:text-rose">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative rounded-[2rem] border border-line bg-surface p-6 shadow-soft sm:p-9">
              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                    className="flex min-h-[22rem] flex-col items-center justify-center text-center" role="status">
                    <CheckCircle2 size={54} className="text-rose" />
                    <h3 className="mt-5 text-3xl">Thank you!</h3>
                    <p className="mt-3 max-w-sm text-muted">
                      {FORMSPREE_ID ? "Your message is on its way. I'll get back to you soon." : "Your email app should have opened with your message ready to send."}
                    </p>
                    <button className="btn btn-ghost mt-7" onClick={() => setStatus("idle")}>Send another message</button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
                    <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block text-sm font-medium">Your name
                        <input className="field mt-2" name="name" value={form.name} onChange={onChange} required autoComplete="name" placeholder="Jane Doe" />
                      </label>
                      <label className="block text-sm font-medium">Your email
                        <input className="field mt-2" type="email" name="email" value={form.email} onChange={onChange} required autoComplete="email" placeholder="jane@example.com" />
                      </label>
                    </div>
                    <label className="block text-sm font-medium">Subject
                      <input className="field mt-2" name="subject" value={form.subject} onChange={onChange} required placeholder="Project inquiry" />
                    </label>
                    <label className="block text-sm font-medium">Message
                      <textarea className="field mt-2 min-h-36 resize-y" name="message" value={form.message} onChange={onChange} required placeholder="Tell me a little about your idea..." />
                    </label>
                    {status === "error" && (
                      <p role="alert" className="text-sm text-rose">
                        The message couldn't be sent. Please try again, or email me directly at {EMAIL}.
                      </p>
                    )}
                    <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
                      <Send size={17} /> {status === "sending" ? "Sending..." : "Send message"}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
