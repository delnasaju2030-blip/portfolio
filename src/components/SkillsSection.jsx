import { motion } from "framer-motion";
import { Code2, Database, Layout, Server, Users, Wrench } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { skillCategories } from "../data/portfolioData";

const categoryIcons = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Users,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Capabilities & Toolkit"
          title="MY TECH STACK"
          subtitle="Modular skill cards ready to be customized with your exact languages, frameworks, and tools in src/data/portfolioData.js."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group, idx) => {
            const Icon = categoryIcons[group.iconName] || Code2;
            const isPurple = group.accent === "purple";

            return (
              <motion.div
                key={group.category}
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
                {/* Top Glow Accent */}
                <div
                  className={`pointer-events-none absolute -top-16 -right-16 h-32 w-32 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${
                    isPurple ? "bg-[#A855F7]/20 opacity-50" : "bg-[#3B82F6]/20 opacity-50"
                  }`}
                />

                <div>
                  <div className="mb-5 flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-110 ${
                        isPurple
                          ? "border-[#A855F7]/40 bg-[#A855F7]/15 text-[#c084fc] shadow-[0_0_16px_rgba(168,85,247,0.25)]"
                          : "border-[#3B82F6]/40 bg-[#3B82F6]/15 text-[#60a5fa] shadow-[0_0_16px_rgba(59,130,246,0.25)]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {group.category}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="rounded-xl border border-white/8 bg-[#050505]/70 px-3.5 py-2.5 transition-all duration-200 hover:border-[#A855F7]/45 hover:bg-[#A855F7]/8"
                      >
                        <p className="text-sm font-medium text-white">{skill.name}</p>
                        <p className="mt-0.5 font-mono text-[10px] tracking-wide text-[#A1A1AA]">
                          {skill.level}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
