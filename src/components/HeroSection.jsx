import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  Braces,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Sparkles,
  Terminal,
} from "lucide-react";
import { personalInfo } from "../data/portfolioData";

const floatingIcons = [
  { Icon: Code2, label: "Code", className: "-top-4 left-6", delay: 0, color: "text-[#A855F7]" },
  { Icon: Terminal, label: "Terminal", className: "top-10 -right-5", delay: 0.6, color: "text-[#3B82F6]" },
  { Icon: Cpu, label: "Systems", className: "bottom-14 -left-6", delay: 1.2, color: "text-[#3B82F6]" },
  { Icon: Braces, label: "Logic", className: "-bottom-3 right-10", delay: 1.8, color: "text-[#A855F7]" },
  { Icon: Database, label: "Data", className: "top-1/2 -right-7", delay: 2.2, color: "text-[#c084fc]" },
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 500], [0, 70]);

  // Typewriter effect
  useEffect(() => {
    const currentRole = personalInfo.typingRoles[roleIndex];
    const speed = isDeleting ? 35 : 65;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
        if (displayText.length + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1600);
        }
      } else {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % personalInfo.typingRoles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-28 pb-16 sm:pt-32"
    >
      {/* Hero-specific glowing orbs */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-[#A855F7]/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-1/4 h-72 w-72 translate-x-1/2 rounded-full bg-[#3B82F6]/20 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Text Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#A855F7]/30 bg-[#0B0B14]/80 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A855F7] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A855F7]" />
            </span>
            <span className="font-mono text-xs tracking-[0.2em] text-[#c084fc] uppercase">
              {personalInfo.greeting}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            <span className="text-gradient-cyber">{personalInfo.name}</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-3 font-display text-2xl font-semibold tracking-tight text-white/95 sm:text-3xl lg:text-4xl"
          >
            {personalInfo.tagline}
          </motion.h2>

          {/* Animated Typing Text */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-4 flex min-h-[28px] items-center gap-2 font-mono text-sm text-[#60a5fa] sm:text-base"
          >
            <span className="text-[#A855F7]">&gt;</span>
            <span>{displayText}</span>
            <span className="inline-block h-5 w-0.5 animate-pulse bg-[#A855F7]" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38 }}
            className="mt-3 text-sm font-medium tracking-wide text-[#c084fc]/90 sm:text-base"
          >
            {personalInfo.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA]"
          >
            {personalInfo.intro}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.55 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-[#A855F7] to-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(168,85,247,0.45)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_35px_rgba(168,85,247,0.7)]"
            >
              <span>Explore My Work</span>
              <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="glass-panel inline-flex items-center gap-2.5 rounded-xl border border-[#A855F7]/35 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#3B82F6]/60 hover:bg-[#A855F7]/10 hover:shadow-[0_0_24px_rgba(59,130,246,0.3)]"
            >
              <Sparkles className="h-4 w-4 text-[#A855F7]" />
              <span>Let&apos;s Connect</span>
            </a>
          </motion.div>
        </div>

        {/* Right Futuristic Animated Profile Frame */}
        <motion.div
          style={{ y: parallaxY }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-88 sm:w-88">
            {/* Outer Rotating Cyber Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-dashed border-[#A855F7]/40"
            />

            {/* Middle Counter-Rotating Gradient Ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 rounded-full border border-[#3B82F6]/40 shadow-[0_0_35px_rgba(59,130,246,0.2)]"
            />

            {/* Glowing Backdrop Aura */}
            <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#A855F7]/30 via-[#3B82F6]/20 to-transparent blur-2xl" />

            {/* Core Profile Frame */}
            <div className="glass-panel relative flex h-56 w-56 items-center justify-center overflow-hidden rounded-full border-2 border-[#A855F7]/50 shadow-[0_0_45px_rgba(168,85,247,0.35)] sm:h-68 sm:w-68">
              {personalInfo.profileImage ? (
                <img
                  src={personalInfo.profileImage}
                  alt="Delna Saju"
                  className="h-full w-full object-cover"
                />
              ) : (
                /* Bespoke Futuristic Cyber Avatar SVG */
                <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#0B0B14] to-[#050505]">
                  <svg
                    viewBox="0 0 240 240"
                    className="h-full w-full"
                    aria-label="Delna Saju Futuristic Avatar"
                  >
                    <defs>
                      <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#A855F7" />
                        <stop offset="100%" stopColor="#3B82F6" />
                      </linearGradient>
                      <radialGradient id="avatarGlow" cx="50%" cy="45%" r="50%">
                        <stop offset="0%" stopColor="#A855F7" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#050505" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    <circle cx="120" cy="120" r="115" fill="url(#avatarGlow)" />

                    {/* Geometric Cyber Grid Lines */}
                    <circle
                      cx="120"
                      cy="120"
                      r="86"
                      fill="none"
                      stroke="url(#avatarGrad)"
                      strokeWidth="0.8"
                      strokeOpacity="0.35"
                    />
                    <path
                      d="M30 120 H210 M120 30 V210"
                      stroke="#3B82F6"
                      strokeWidth="0.5"
                      strokeOpacity="0.2"
                    />

                    {/* Stylized Developer Silhouette */}
                    <circle
                      cx="120"
                      cy="92"
                      r="28"
                      fill="#0B0B14"
                      stroke="url(#avatarGrad)"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M66 196 C66 154, 92 136, 120 136 C148 136, 174 154, 174 196"
                      fill="#0B0B14"
                      stroke="url(#avatarGrad)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Cyber Visor / Accent */}
                    <path
                      d="M100 90 Q120 84 140 90"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Monogram Badge */}
                    <rect
                      x="92"
                      y="158"
                      width="56"
                      height="24"
                      rx="12"
                      fill="#050505"
                      stroke="url(#avatarGrad)"
                      strokeWidth="1.5"
                    />
                    <text
                      x="120"
                      y="174"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="600"
                      letterSpacing="2"
                    >
                      DELNA
                    </text>
                  </svg>

                  {/* Subtle Animated Scanline */}
                  <motion.div
                    animate={{ y: ["-100%", "200%"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="pointer-events-none absolute inset-x-0 h-12 bg-gradient-to-b from-transparent via-[#A855F7]/15 to-transparent"
                  />
                </div>
              )}
            </div>

            {/* Floating Technology Icons */}
            {floatingIcons.map(({ Icon, label, className, delay, color }) => (
              <motion.div
                key={label}
                aria-label={label}
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  delay,
                  ease: "easeInOut",
                }}
                className={`glass-panel absolute ${className} flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 shadow-[0_0_20px_rgba(168,85,247,0.25)]`}
              >
                <Icon className={`h-5 w-5 ${color}`} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll down to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs font-mono tracking-widest text-[#A1A1AA] transition-colors hover:text-white"
      >
        <span>SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-8 w-5 items-start justify-center rounded-full border border-[#A855F7]/50 p-1"
        >
          <ArrowDown className="h-3 w-3 text-[#A855F7]" />
        </motion.div>
      </motion.a>
    </section>
  );
}
