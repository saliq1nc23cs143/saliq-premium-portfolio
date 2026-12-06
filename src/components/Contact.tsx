import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Reveal, SectionHead } from "./ui";
import { contact } from "../data";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

type Field = "name" | "email" | "subject" | "message";

export default function Contact() {
  const [values, setValues] = useState<Record<Field, string>>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [opened, setOpened] = useState(false);
  const reduce = useReducedMotion();

  const update = (field: Field) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setOpened(false);
  };

  /**
   * No backend is configured for this static site, so the form composes a
   * pre-filled email in the visitor's own mail client. It never claims to have
   * sent anything, and nothing leaves the browser until they press send there.
   */
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = values.subject.trim() || `Portfolio enquiry from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`;
    const href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setOpened(true);
  };

  const inputClass =
    "w-full rounded-xl border border-white/[0.09] bg-white/[0.02] px-4 py-3 text-[0.88rem] text-paper placeholder:text-silver/35 transition-colors duration-300 focus:border-gold/50 focus:bg-white/[0.035] focus:outline-none";

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28 lg:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 55% at 20% 20%, rgba(214,180,106,.10), transparent 65%), radial-gradient(50% 50% at 85% 75%, rgba(86,139,255,.12), transparent 70%)",
        }}
      />
      <div aria-hidden className="grid-veil pointer-events-none absolute inset-0 opacity-40" />

      <div className="shell relative">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHead
              index="08"
              label="Contact"
              title={
                <>
                  Have an Idea?{" "}
                  <span className="serif text-gold-soft">Let&apos;s Build Something Meaningful.</span>
                </>
              }
              description={contact.supporting}
            />

            <Reveal delay={0.15}>
              <div className="mt-10 space-y-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-gold/30"
                >
                  <Mail className="h-4 w-4 text-gold/70" strokeWidth={1.6} />
                  <span className="flex-1 text-[0.86rem] text-paper/90">{contact.email}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-silver/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                </a>
                <a
                  href={`tel:${contact.phoneHref}`}
                  className="group flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-gold/30"
                >
                  <Phone className="h-4 w-4 text-gold/70" strokeWidth={1.6} />
                  <span className="flex-1 text-[0.86rem] text-paper/90">{contact.phone}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-silver/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                </a>
                <div className="flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5">
                  <MapPin className="h-4 w-4 text-gold/70" strokeWidth={1.6} />
                  <span className="flex-1 text-[0.86rem] text-paper/90">{contact.location}</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a href={`mailto:${contact.email}`} className="btn btn-gold w-full">
                  Email Me
                  <Mail className="h-4 w-4" strokeWidth={1.8} />
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-ghost w-full px-3!"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-ghost w-full px-3!"
                  >
                    <GithubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="glass relative rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-[1.05rem] text-paper">Send a message</h3>
                <span className="text-[0.58rem] uppercase tracking-[0.24em] text-silver/40">
                  Direct to inbox
                </span>
              </div>

              <form onSubmit={onSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-[0.62rem] uppercase tracking-[0.2em] text-silver/55">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={values.name}
                      onChange={update("name")}
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-[0.62rem] uppercase tracking-[0.2em] text-silver/55">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={values.email}
                      onChange={update("email")}
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="mb-2 block text-[0.62rem] uppercase tracking-[0.2em] text-silver/55">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={update("subject")}
                    placeholder="What would you like to discuss?"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-[0.62rem] uppercase tracking-[0.2em] text-silver/55">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={values.message}
                    onChange={update("message")}
                    placeholder="Tell me about the idea, role or collaboration…"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={reduce ? undefined : { y: -2 }}
                  className="btn btn-gold w-full"
                >
                  <Send className="h-4 w-4" strokeWidth={1.8} />
                  Send Message
                </motion.button>

                <div aria-live="polite">
                  {opened ? (
                    <p className="flex items-start gap-2 text-[0.72rem] leading-relaxed text-gold/85">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                      Your email app should now be open with this message pre-filled. Press send
                      there to reach {contact.email}.
                    </p>
                  ) : (
                    <p className="text-[0.72rem] leading-relaxed text-silver/45">
                      This static site has no server, so the form opens your email app with the
                      message pre-filled. Nothing is sent automatically. To deliver messages
                      directly, connect a form service such as Formspree in{" "}
                      <code className="text-silver/70">src/components/Contact.tsx</code>.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
