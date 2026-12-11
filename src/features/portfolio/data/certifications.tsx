import type { Certification } from "../types/certifications";
import { CodeXmlIcon, LightbulbIcon } from "lucide-react";

export const CERTIFICATIONS: Certification[] = [
  {
    id: "01",
    title: "CS50x",
    issuer: "Harvard University",
    icon: <LightbulbIcon />,
    issueDate: "2025-08-25",
    credentialURL:
      "https://certificates.cs50.io/5d51825d-9830-420e-a844-7e0b6956ad03.pdf?size=a4",
  },
  {
    id: "02",
    title: "Frontend Developer",
    issuer: "HackerRank",
    icon: <CodeXmlIcon />,
    issueDate: "2026-12-11",
    credentialURL:
      "https://www.hackerrank.com/certificates/iframe/778dfa019518",
  },
];
