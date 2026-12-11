export type Education = {
  id: string;
  school: string;
  degree?: string;
  fieldOfStudy?: string;
  /**
   * Custom icon element (e.g., Lucide icon or custom SVG).
   */
  icon?: React.ReactElement;
  period: {
    start: string;
    end?: string;
  };
  description?: string;
  skills?: string[];
  isExpanded?: boolean;
};
