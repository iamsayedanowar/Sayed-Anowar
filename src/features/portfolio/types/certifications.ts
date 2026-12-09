export type Certification = {
  id: string;
  title: string;
  issuer: string;
  /**
   * Custom icon element (e.g., Lucide icon or custom SVG).
   */
  icon?: React.ReactElement;
  /**
   * Issue date in ISO format (YYYY-MM-DD).
   */
  issueDate: string;
  /**
   * Public verification URL or link to the certificate document. Used as the anchor href.
   */
  credentialURL: string;
};
