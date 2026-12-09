export type User = {
  firstName: string;
  lastName: string;
  /** Preferred public-facing name */
  displayName: string;
  /** Handle/username used in links or mentions */
  username: string;
  gender: "male" | "female" | "non-binary";
  /** e.g. "he/him", "she/her", "they/them" */
  pronouns: string;
  bio: string;
  /** Short phrases about the person, swapped in the profile header */
  taglines: string[];
  /** General location for display */
  address: string;
  /** Public URL to resume */
  resumeUrl: string;
  email: string;
  /** Personal website URL */
  website: string;
  /** Primary/current role shown on profile */
  jobTitle: string;
  /** Rich about section; supports Markdown */
  about: string;
  /** Public URL to avatar image */
  avatar: string;
  /** Open Graph image URL for social sharing */
  ogImage: string;
  /** SEO keywords list for metadata */
  keywords: string[];
  /** Time zone in IANA format (e.g., "Asia/Ho_Chi_Minh") */
  timeZone: string;
  /** Profile/site start date in YYYY-MM-DD */
  dateCreated: string;
};
