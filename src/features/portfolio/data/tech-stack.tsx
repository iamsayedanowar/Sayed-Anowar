import type { TechStack } from "../types/tech-stack";

function TechStackIcon({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt=""
      className={`size-3.5 shrink-0 ${className ?? ""}`}
      aria-hidden
    />
  );
}

export const TECH_STACK: TechStack[] = [
  {
    key: "typescript",
    title: "TypeScript",
    icon: <TechStackIcon src="/icons/typescript.svg" />,
    categories: ["Languages"],
  },
  {
    key: "javascript",
    title: "JavaScript",
    icon: <TechStackIcon src="/icons/javascript.svg" />,
    categories: ["Languages"],
  },
  {
    key: "python",
    title: "Python",
    icon: <TechStackIcon src="/icons/python.svg" />,
    categories: ["Languages"],
  },
  {
    key: "html5",
    title: "HTML5",
    icon: <TechStackIcon src="/icons/html5.svg" />,
    categories: ["Languages"],
  },
  {
    key: "css",
    title: "CSS",
    icon: <TechStackIcon src="/icons/css.svg" />,
    categories: ["Languages"],
  },
  {
    key: "react",
    title: "React",
    icon: <TechStackIcon src="/icons/react.svg" />,
    categories: ["Frontend"],
  },
  {
    key: "nextjs",
    title: "Next.js",
    icon: <TechStackIcon src="/icons/nextjs.svg" />,
    categories: ["Frontend"],
  },
  {
    key: "astro",
    title: "Astro",
    icon: <TechStackIcon src="/icons/astro.svg" />,
    categories: ["Frontend"],
  },
  {
    key: "tanstack",
    title: "TanStack",
    icon: <TechStackIcon src="/icons/tanstack.svg" className="dark:invert" />,
    categories: ["Frontend"],
  },
  {
    key: "tailwindcss",
    title: "Tailwind CSS",
    icon: <TechStackIcon src="/icons/tailwindcss.svg" />,
    categories: ["Frontend"],
  },
  {
    key: "shadcn-ui",
    title: "shadcn/ui",
    icon: <TechStackIcon src="/icons/shadcn.svg" className="dark:invert" />,
    categories: ["Frontend"],
  },
  {
    key: "base-ui",
    title: "Base UI",
    icon: <TechStackIcon src="/icons/baseui.svg" className="dark:invert" />,
    categories: ["Frontend"],
  },
  {
    key: "motion",
    title: "Motion",
    icon: <TechStackIcon src="/icons/motion.svg" />,
    categories: ["Frontend"],
  },
  {
    key: "gsap",
    title: "GSAP",
    icon: <TechStackIcon src="/icons/gsap.svg" />,
    categories: ["Frontend"],
  },
  {
    key: "magic-ui",
    title: "Magic UI",
    icon: <TechStackIcon src="/icons/magic-ui.svg" />,
    categories: ["Frontend"],
  },
  {
    key: "kibo-ui",
    title: "Kibo UI",
    icon: (
      <TechStackIcon
        src="/icons/kibo-ui.svg"
        className="invert dark:invert-0"
      />
    ),
    categories: ["Frontend"],
  },
  {
    key: "nodejs",
    title: "Node.js",
    icon: <TechStackIcon src="/icons/nodejs.svg" />,
    categories: ["Backend & Databases"],
  },
  {
    key: "supabase",
    title: "Supabase",
    icon: <TechStackIcon src="/icons/supabase.svg" />,
    categories: ["Backend & Databases"],
  },
  {
    key: "firebase",
    title: "Firebase",
    icon: <TechStackIcon src="/icons/firebase.svg" />,
    categories: ["Backend & Databases"],
  },
  {
    key: "convex",
    title: "Convex",
    icon: <TechStackIcon src="/icons/convex.svg" />,
    categories: ["Backend & Databases"],
  },
  {
    key: "appwrite",
    title: "Appwrite",
    icon: <TechStackIcon src="/icons/appwrite.svg" />,
    categories: ["Backend & Databases"],
  },
  {
    key: "neondb",
    title: "NeonDB",
    icon: <TechStackIcon src="/icons/neon.svg" />,
    categories: ["Backend & Databases"],
  },
  {
    key: "clerk",
    title: "Clerk",
    icon: <TechStackIcon src="/icons/clerk.svg" />,
    categories: ["Backend & Databases"],
  },
  {
    key: "better-auth",
    title: "Better Auth",
    icon: (
      <TechStackIcon src="/icons/better-auth.svg" className="dark:invert" />
    ),
    categories: ["Backend & Databases"],
  },
  {
    key: "vercel",
    title: "Vercel",
    icon: <TechStackIcon src="/icons/vercel.svg" className="dark:invert" />,
    categories: ["Cloud & Hosting"],
  },
  {
    key: "cloudflare",
    title: "Cloudflare",
    icon: <TechStackIcon src="/icons/cloudflare.svg" />,
    categories: ["Cloud & Hosting"],
  },
  {
    key: "netlify",
    title: "Netlify",
    icon: <TechStackIcon src="/icons/netlify.svg" />,
    categories: ["Cloud & Hosting"],
  },
  {
    key: "figma",
    title: "Figma",
    icon: <TechStackIcon src="/icons/figma.svg" />,
    categories: ["Design"],
  },
  {
    key: "paper",
    title: "Paper",
    icon: <TechStackIcon src="/icons/paper.svg" />,
    categories: ["Design"],
  },
  {
    key: "illustrator",
    title: "Illustrator",
    icon: <TechStackIcon src="/icons/illustrator.svg" />,
    categories: ["Design"],
  },
  {
    key: "photoshop",
    title: "Photoshop",
    icon: <TechStackIcon src="/icons/photoshop.svg" />,
    categories: ["Design"],
  },
  {
    key: "claude",
    title: "Claude",
    icon: <TechStackIcon src="/icons/claude.svg" />,
    categories: ["AI Tools"],
  },
  {
    key: "chatgpt",
    title: "ChatGPT",
    icon: <TechStackIcon src="/icons/chatgpt.svg" className="dark:invert" />,
    categories: ["AI Tools"],
  },
  {
    key: "gemini",
    title: "Gemini",
    icon: <TechStackIcon src="/icons/gemini.svg" />,
    categories: ["AI Tools"],
  },
  {
    key: "grok",
    title: "Grok",
    icon: <TechStackIcon src="/icons/grok.svg" className="dark:invert" />,
    categories: ["AI Tools"],
  },
  {
    key: "meta-ai",
    title: "Meta AI",
    icon: <TechStackIcon src="/icons/metaai.svg" />,
    categories: ["AI Tools"],
  },
  {
    key: "git",
    title: "Git",
    icon: <TechStackIcon src="/icons/git.svg" />,
    categories: ["Dev Tools"],
  },
  {
    key: "github",
    title: "GitHub",
    icon: <TechStackIcon src="/icons/github.svg" className="dark:invert" />,
    categories: ["Dev Tools"],
  },
  {
    key: "pnpm",
    title: "pnpm",
    icon: <TechStackIcon src="/icons/pnpm.svg" />,
    categories: ["Dev Tools"],
  },
  {
    key: "npm",
    title: "npm",
    icon: <TechStackIcon src="/icons/npm.svg" />,
    categories: ["Dev Tools"],
  },
  {
    key: "postman",
    title: "Postman",
    icon: <TechStackIcon src="/icons/postman.svg" />,
    categories: ["Dev Tools"],
  },
  {
    key: "terminal",
    title: "Terminal",
    icon: <TechStackIcon src="/icons/windows-terminal.svg" />,
    categories: ["Dev Tools"],
  },
  {
    key: "powershell",
    title: "PowerShell",
    icon: <TechStackIcon src="/icons/powershell.svg" />,
    categories: ["Dev Tools"],
  },
  {
    key: "vscode",
    title: "VS Code",
    icon: <TechStackIcon src="/icons/visual-studio-code.svg" />,
    categories: ["Editors & IDEs"],
  },
  {
    key: "webstorm",
    title: "WebStorm",
    icon: <TechStackIcon src="/icons/webstorm.svg" />,
    categories: ["Editors & IDEs"],
  },
  {
    key: "zed",
    title: "Zed",
    icon: <TechStackIcon src="/icons/zed.svg" />,
    categories: ["Editors & IDEs"],
  },
  {
    key: "antigravity",
    title: "Antigravity",
    icon: <TechStackIcon src="/icons/antigravity.svg" />,
    categories: ["Editors & IDEs"],
  },
  {
    key: "fleet",
    title: "Fleet",
    icon: <TechStackIcon src="/icons/fleet.svg" />,
    categories: ["Editors & IDEs"],
  },
  {
    key: "windows",
    title: "Windows",
    icon: <TechStackIcon src="/icons/windows11.svg" />,
    categories: ["Everyday"],
  },
  {
    key: "chrome",
    title: "Chrome",
    icon: <TechStackIcon src="/icons/chrome.svg" />,
    categories: ["Everyday"],
  },
  {
    key: "firefox-dev",
    title: "Firefox Dev",
    icon: <TechStackIcon src="/icons/firefox.svg" />,
    categories: ["Everyday"],
  },
  {
    key: "localsend",
    title: "LocalSend",
    icon: <TechStackIcon src="/icons/localsend.svg" />,
    categories: ["Everyday"],
  },
  {
    key: "spotify",
    title: "Spotify",
    icon: <TechStackIcon src="/icons/spotify.svg" />,
    categories: ["Everyday"],
  },
  {
    key: "yt-music",
    title: "YT Music",
    icon: <TechStackIcon src="/icons/youtube-music.svg" />,
    categories: ["Everyday"],
  },
  {
    key: "youtube",
    title: "YouTube",
    icon: <TechStackIcon src="/icons/youtube.svg" />,
    categories: ["Everyday"],
  },
];
