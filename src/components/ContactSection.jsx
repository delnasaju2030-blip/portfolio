import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import { SocialIcon } from "./SocialIcons";
import SectionHeading from "./SectionHeading";
import { socialLinks } from "../data/portfolioData";

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Get In Touch"
          title="LET'S BUILD SOMETHING AMAZING"
          subtitle="Have an idea, opportunity, or just want to connect? I'd love to hear from you."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block font-mono text-xs tracking-wider text-[#A1A1AA] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#050505]/80 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition-all outline-none focus:border-[#A855F7] focus:shadow-[0_0_16px_rgba(168,85,247,0.25)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-mono text-xs tracking-wider text-[#A1A1AA] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#050505]/80 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition-all outline-none focus:border-[#3B82F6] focus:shadow-[0_0_16px_rgba(59,130,246,0.25)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block font-mono text-xs tracking-wider text-[#A1A1AA] uppercase"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration, internship, or hello!"
                  className="w-full rounded-xl border border-white/10 bg-[#050505]/80 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition-all outline-none focus:border-[#A855F7] focus:shadow-[0_0_16px_rgba(168,85,247,0.25)]"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block font-mono text-xs tracking-wider text-[#A1A1AA] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Tell me about your idea or opportunity..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#050505]/80 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition-all outline-none focus:border-[#3B82F6] focus:shadow-[0_0_16px_rgba(59,130,246,0.25)]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(168,85,247,0.4)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_32px_rgba(168,85,247,0.65)]"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Message received! Thank you for reaching out — I&apos;ll get back to you soon.
                  </span>
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Social Links & Direct Info */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">
                Connect Across Platforms
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                Open to internships, collaborative projects, hackathons, and tech conversations.
                Update your links anytime in{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[#c084fc]">
                  portfolioData.js
                </code>
                .
              </p>

              <div className="mt-6 space-y-3.5">
                {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target={social.name === "Email" ? undefined : "_blank"}
                      rel={social.name === "Email" ? undefined : "noreferrer"}
                      className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#050505]/70 p-4 transition-all duration-300 hover:border-[#A855F7]/50 hover:bg-[#A855F7]/10 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A855F7]/30 bg-[#A855F7]/15 text-[#c084fc] transition-transform duration-300 group-hover:scale-110">
                          <SocialIcon name={social.iconName} className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">{social.name}</p>
                          <p className="font-mono text-xs text-[#A1A1AA]">{social.handle}</p>
                        </div>
                      </div>

                      <span className="font-mono text-xs text-[#60a5fa] opacity-70 transition-opacity group-hover:opacity-100">
                        ↗
                      </span>
                    </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
