import {
  GraduationCapIcon,
  SchoolIcon,
  UniversityIcon,
} from "lucide-react";

import type { Education } from "@/features/portfolio/types/education";

export const EDUCATION: Education[] = [
  {
    id: "04",
    school: "Dumkal Institute of Engineering & Technology",
    degree: "Bachelor's degree",
    fieldOfStudy: "Computer Science",
    icon: <GraduationCapIcon />,
    period: {
      start: "2024",
    },
    description: `- Pursuing a bachelor's degree in computer science.`,
    skills: ["MAKAUT", "DIET", "B. TECH", "CSE"],
  },
  {
    id: "03",
    school: "Dumkal Polytechnic",
    degree: "Diploma in engineering",
    fieldOfStudy: "Computer Science",
    icon: <UniversityIcon />,
    period: {
      start: "2021",
      end: "2024",
    },
    description: `- Completed a diploma in computer science and technology.`,
    skills: ["WEBSCTE", "Diploma", "Polytechnic", "CST"],
  },
  {
    id: "02",
    school: "Nashipur High Madrasah",
    degree: "Higher Secondary",
    fieldOfStudy: "Arts",
    icon: <SchoolIcon />,
    period: {
      start: "2019",
      end: "2021",
    },
    description: `- Completed higher secondary education under the board WBCHSE.`,
    skills: ["WBCHSE", "HS", "Arts"],
  },
  {
    id: "01",
    school: "Chak Islampur S.C.M High School",
    degree: "Secondary Education",
    fieldOfStudy: "General Studies",
    icon: <SchoolIcon />,
    period: {
      start: "2013",
      end: "2019",
    },
    description: `- Completed secondary education under the board WBBSE.`,
    skills: ["WBBSE", "SE", "General Studies"],
  },
];
