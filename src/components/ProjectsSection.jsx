import { motion } from "framer-motion";
import { ExternalLink, Layers } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import SectionHeading from "./SectionHeading";
import { projectsData } from "../data/portfolioData";

function ProjectPreviewArtwork({ variant, title }) {
  if (variant === "neural") {
    return (
      <svg viewBox="0 0 400 220" className="h-full w-full" aria-label={title}>
        <defs>
          <linearGradient id="proj1Grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="#070710" />
        <circle cx="320" cy="40" r="80" fill="#A855F7" fillOpacity="0.15" />
        <circle cx="80" cy="180" r="70" fill="#3B82F6" fillOpacity="0.15" />
        {/* Glass UI Mockup */}
        <rect x="28" y="26" width="344" height="168" rx="14" fill="#0B0B14" stroke="#A855F7" strokeOpacity="0.35" />
        <rect x="44" y="44" width="90" height="10" rx="5" fill="#A855F7" fillOpacity="0.8" />
        <rect x="44" y="64" width="140" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.2" />
        <rect x="44" y="88" width="150" height="86" rx="10" fill="url(#proj1Grad)" stroke="#FFFFFF" strokeOpacity="0.1" />
        <rect x="208" y="88" width="146" height="38" rx="8" fill="#131325" stroke="#3B82F6" strokeOpacity="0.4" />
        <rect x="208" y="136" width="146" height="38" rx="8" fill="#131325" stroke="#A855F7" strokeOpacity="0.4" />
        {/* Neural Nodes */}
        <circle cx="80" cy="130" r="6" fill="#A855F7" />
        <circle cx="120" cy="112" r="5" fill="#3B82F6" />
        <circle cx="155" cy="142" r="6" fill="#c084fc" />
        <path d="M80 130 L120 112 L155 142" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" fill="none" />
      </svg>
    );
  }

  if (variant === "telemetry") {
    return (
      <svg viewBox="0 0 400 220" className="h-full w-full" aria-label={title}>
        <rect width="400" height="220" fill="#070710" />
        <circle cx="200" cy="110" r="110" fill="#3B82F6" fillOpacity="0.1" />
        <rect x="28" y="26" width="344" height="168" rx="14" fill="#0B0B14" stroke="#3B82F6" strokeOpacity="0.4" />
        {/* Wave Graph */}
        <path
          d="M46 146 Q95 90, 140 128 T235 95 T350 118"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="3"
        />
        <path
          d="M46 156 Q105 110, 155 140 T255 110 T350 132"
          fill="none"
          stroke="#A855F7"
          strokeWidth="2"
          strokeOpacity="0.7"
        />
        <rect x="46" y="44" width="76" height="24" rx="6" fill="#3B82F6" fillOpacity="0.2" stroke="#3B82F6" strokeOpacity="0.5" />
        <rect x="132" y="44" width="76" height="24" rx="6" fill="#A855F7" fillOpacity="0.2" stroke="#A855F7" strokeOpacity="0.5" />
        <circle cx="338" cy="56" r="6" fill="#22c55e" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-label={title}>
      <rect width="400" height="220" fill="#070710" />
      <circle cx="90" cy="50" r="80" fill="#A855F7" fillOpacity="0.14" />
      <rect x="28" y="26" width="344" height="168" rx="14" fill="#0B0B14" stroke="#A855F7" strokeOpacity="0.35" />
      {/* Code Editor Bars */}
      <circle cx="48" cy="44" r="4" fill="#ef4444" fillOpacity="0.8" />
      <circle cx="62" cy="44" r="4" fill="#eab308" fillOpacity="0.8" />
      <circle cx="76" cy="44" r="4" fill="#22c55e" fillOpacity="0.8" />
      <rect x="46" y="64" width="110" height="8" rx="4" fill="#A855F7" fillOpacity="0.75" />
      <rect x="64" y="84" width="170" height="7" rx="3.5" fill="#3B82F6" fillOpacity="0.6" />
      <rect x="64" y="102" width="130" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.25" />
      <rect x="46" y="120" width="90" height="7" rx="3.5" fill="#c084fc" fillOpacity="0.5" />
      <rect x="255" y="64" width="95" height="106" rx="10" fill="#131325" stroke="#3B82F6" strokeOpacity="0.35" />
      <polygon points="302,88 326,130 278,130" fill="none" stroke="#A855F7" strokeWidth="2" />
    </svg>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Selected Works"
          title="FEATURED PROJECTS"
          subtitle="Placeholder project showcases engineered for easy replacement with your real repositories, screenshots, and live deployments."
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Preview Image / Cyber Mockup */}
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#050505]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                    <ProjectPreviewArtwork
                      variant={project.previewVariant}
                      title={project.title}
                    />
                  </div>
                )}

                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#A855F7]/40 bg-[#050505]/80 px-3 py-1 font-mono text-[10px] tracking-wider text-[#c084fc] uppercase backdrop-blur-md">
                  <Layers className="h-3 w-3" />
                  <span>{project.badge}</span>
                </div>
              </div>

              {/* Project Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-[#c084fc]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#3B82F6]/25 bg-[#3B82F6]/10 px-2.5 py-1 font-mono text-xs text-[#60a5fa]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-white transition-all hover:border-[#A855F7]/50 hover:bg-[#A855F7]/15"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#3B82F6] px-3.5 py-2.5 text-xs font-semibold text-white shadow-[0_0_16px_rgba(168,85,247,0.3)] transition-all hover:shadow-[0_0_24px_rgba(168,85,247,0.6)]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
