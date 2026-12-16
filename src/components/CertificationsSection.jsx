import { motion } from "framer-motion";
import { Award, Cpu, Terminal, Trophy, Zap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { certificationsData } from "../data/portfolioData";

const certIcons = {
  Award,
  Cpu,
  Terminal,
  Zap,
  Trophy,
};

export default function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Milestones & Credentials"
          title="CERTIFICATIONS & ACHIEVEMENTS"
          subtitle="A modular card layout to showcase technical certifications, workshops, hackathons, technical events, and academic milestones."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificationsData.map((item, idx) => {
            const Icon = certIcons[item.iconName] || Award;
            const isPurple = item.accent === "purple";

            return (
              <motion.div
                key={`${item.category}-${idx}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-panel glass-panel-hover group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6"
              >
                <div
                  className={`pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${
                    isPurple ? "bg-[#A855F7]/20 opacity-40" : "bg-[#3B82F6]/20 opacity-40"
                  }`}
                />

                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                        isPurple
                          ? "border-[#A855F7]/40 bg-[#A855F7]/15 text-[#c084fc]"
                          : "border-[#3B82F6]/40 bg-[#3B82F6]/15 text-[#60a5fa]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="rounded-full border border-white/10 bg-[#050505]/70 px-3 py-1 font-mono text-[10px] tracking-wider text-[#A1A1AA] uppercase">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-[#c084fc]">
                    {item.title}
                  </h3>

                  <p className="mt-1 font-mono text-xs text-[#60a5fa]">
                    {item.issuer} • {item.date}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
