import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 flex flex-col ${alignment}`}
    >
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#A855F7]/30 bg-[#A855F7]/10 px-3.5 py-1 font-mono text-xs tracking-widest text-[#c084fc] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7] shadow-[0_0_8px_#A855F7]" />
          {eyebrow}
        </span>
      )}

      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        <span className="text-gradient-cyber">{title}</span>
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          {subtitle}
        </p>
      )}

      <div className="mt-5 h-0.5 w-20 rounded-full bg-gradient-to-r from-[#A855F7] to-[#3B82F6] shadow-[0_0_12px_rgba(168,85,247,0.6)]" />
    </motion.div>
  );
}
