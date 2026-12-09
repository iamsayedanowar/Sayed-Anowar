import type { Award } from "../types/awards";
import { LightbulbIcon } from "lucide-react";

export const AWARDS: Award[] = [
  {
    id: "01",
    prize: "CS50x",
    title: "HarvardX",
    date: "2025-08",
    grade: "Certificate",
    icon: <LightbulbIcon />,
    description: `CS50 congratulates Sayed Anowar on completing CS50x, which includes ten problem sets and a final project. This was issued in 2025 from Cambridge, Massachusetts.`,
    referenceLink:
      "https://certificates.cs50.io/5d51825d-9830-420e-a844-7e0b6956ad03.pdf?size=a4",
  },
];
