import { motion } from "framer-motion";
import { GraduationCap, MapPin, CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { educationData } from "../data/portfolioData";

export default function EducationSection() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Academic Foundation"
          title="MY ACADEMIC JOURNEY"
          subtitle="Continuous growth through formal computer science education and hands-on engineering."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Glowing Vertical Timeline Line */}
          <div className="absolute top-2 bottom-2 left-2.5 w-0.5 bg-gradient-to-b from-[#A855F7] via-[#3B82F6] to-transparent shadow-[0_0_12px_rgba(168,85,247,0.6)] sm:left-4" />

          <div className="space-y-10">
            {educationData.map((edu, idx) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Timeline Node */}
                <span className="absolute -left-[23px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#A855F7] bg-[#050505] shadow-[0_0_15px_#A855F7] sm:-left-[31px]">
                  <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
                </span>

                <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#A855F7]/40 bg-[#A855F7]/15 text-[#c084fc] shadow-[0_0_16px_rgba(168,85,247,0.25)]">
                        <GraduationCap className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                          {edu.institution}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#60a5fa] sm:text-base">
                          {edu.course}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A855F7]/40 bg-[#A855F7]/15 px-3.5 py-1 font-mono text-xs font-medium text-[#c084fc]">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#A855F7]" />
                      {edu.status}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA]">
                    <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" />
                    <span>{edu.location}</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                    {edu.description}
                  </p>

                  {edu.highlights && edu.highlights.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-3">
                      {edu.highlights.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#050505]/70 px-3 py-1.5 text-xs text-white/90"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#3B82F6]" />
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
