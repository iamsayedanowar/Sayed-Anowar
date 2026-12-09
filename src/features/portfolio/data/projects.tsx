import type { Project } from "../types/projects";
import { Bot, CloudLightning, KeyRound } from "lucide-react";

export const PROJECTS: Project[] = [
  {
    id: "01",
    title: "MonoWeather",
    period: {
      start: "11.2026",
      end: "11.2026",
    },
    link: "https://github.com/iamsayedanowar/MonoWeather",
    skills: [
      "Open Source",
      "React",
      "Vite",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack",
      "OpenWeather",
      "MapLibre GL",
      "mapcn",
      "Cloudflare",
    ],
    description: `Displays real-time weather conditions, 5-day forecasts, air quality metrics, and interactive maps using data from OpenWeatherMap.
- Current weather conditions and atmospheric overview
- Interactive map with real-time location tracking
- Five-day forecast with three-hour intervals
- Air quality data covering eight major pollutants
`,
    icon: <CloudLightning />,
    isExpanded: true,
  },
  {
    id: "02",
    title: "PassPlex",
    period: {
      start: "07.2025",
      end: "12.2026",
    },
    link: "https://github.com/iamsayedanowar/PassPlex",
    skills: [
      "Open Source",
      "React",
      "Vite",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "shadcn/ui",
      "CSPRNG",
      "Netlify",
    ],
    description: `A cryptographically strong password generator featuring hardware entropy and zero telemetry.
- Advanced Password Generation and Customization Studio
- Diceware Passphrase Generator with EFF Wordlist
- Batch Password Generation with Bulk Export
- Offline Password Strength and Security Auditor
`,
    icon: <KeyRound />,
    isExpanded: false,
  },
  {
    id: "03",
    title: "LexaAI",
    period: {
      start: "12.2025",
      end: "11.2026",
    },
    link: "https://github.com/iamsayedanowar/LexaAI",
    skills: [
      "Open Source",
      "React",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "Motion",
      "Appwrite",
      "OpenRouter",
      "Vercel",
    ],
    description: `It offers a modern, fast, and interactive chat experience, with support for multimodal models, free of charge.
- Multi-File Attachments with Seamless Document Support
- Speech Synthesis with Natural-Sounding Voice Output
- Chat Export with Multiple Download Formats
- Clean, Responsive UI with Interactive Components
`,
    icon: <Bot />,
    isExpanded: false,
  },
];
