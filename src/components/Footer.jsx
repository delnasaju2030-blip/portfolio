import { SocialIcon } from "./SocialIcons";
import { personalInfo, socialLinks } from "../data/portfolioData";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="relative border-t border-white/10 bg-[#050505]/90 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-white">
            Designed &amp; Developed with <span className="text-[#A855F7]">❤️</span> by Delna Saju
          </p>
          <p className="mt-1 font-mono text-xs text-[#A1A1AA]">
            &copy; {CURRENT_YEAR} {personalInfo.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                aria-label={social.name}
                target={social.name === "Email" ? undefined : "_blank"}
                rel={social.name === "Email" ? undefined : "noreferrer"}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0B0B14] text-[#A1A1AA] transition-all duration-300 hover:border-[#A855F7]/60 hover:text-white hover:shadow-[0_0_18px_rgba(168,85,247,0.35)]"
              >
                <SocialIcon name={social.iconName} className="h-4 w-4" />
              </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
