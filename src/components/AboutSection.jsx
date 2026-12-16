import { motion } from "framer-motion";
import { Lightbulb, Rocket, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { aboutData } from "../data/portfolioData";

const iconMap = {
  Sparkles,
  Lightbulb,
  Rocket,
};

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Identity & Mindset"
          title={aboutData.heading}
          subtitle="Exploring computer science with curiosity, discipline, and an eye for impactful engineering."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Narrative Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:col-span-6"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-[#A855F7]/15 blur-3xl" />

            <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-1 font-mono text-xs text-[#60a5fa]">
              <span>// CSE @ AMAL JYOTHI</span>
            </div>

            <div className="space-y-5 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {aboutData.paragraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? "text-white/90" : ""}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="font-mono text-xs tracking-wider text-[#A1A1AA] uppercase">
                  Focus
                </p>
                <p className="mt-1 font-display text-base font-semibold text-white">
                  Software &amp; Web Engineering
                </p>
              </div>
              <div>
                <p className="font-mono text-xs tracking-wider text-[#A1A1AA] uppercase">
                  Approach
                </p>
                <p className="mt-1 font-display text-base font-semibold text-[#c084fc]">
                  Learn • Build • Iterate
                </p>
              </div>
            </div>
          </motion.div>

          {/* 3 Glowing Info Cards */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {aboutData.highlights.map((item, idx) => {
              const Icon = iconMap[item.iconName] || Sparkles;
              const isPurple = item.accent === "purple";

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-panel glass-panel-hover group relative overflow-hidden rounded-2xl p-6"
                >
                  <div
                    className={`pointer-events-none absolute inset-y-0 left-0 w-1 ${
                      isPurple
                        ? "bg-gradient-to-b from-[#A855F7] to-transparent"
                        : "bg-gradient-to-b from-[#3B82F6] to-transparent"
                    }`}
                  />

                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${
                        isPurple
                          ? "border-[#A855F7]/40 bg-[#A855F7]/15 text-[#c084fc] shadow-[0_0_20px_rgba(168,85,247,0.25)]"
                          : "border-[#3B82F6]/40 bg-[#3B82F6]/15 text-[#60a5fa] shadow-[0_0_20px_rgba(59,130,246,0.25)]"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
