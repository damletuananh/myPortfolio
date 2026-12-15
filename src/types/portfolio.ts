export type ClientCategory = "web" | "3d" | "motion" | "brand";

export interface ClientRow {
  id: string;
  name: string;
  category: ClientCategory;
  year: string;
  featured?: boolean;
  tooltipLabel?: string;
  tooltipNote?: string;
  url?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  items: string[];
}

export interface AboutContentData {
  title: string;
  headerSplit: {
    left: string;
    right: string;
  };
  headerCenterNote: string;
  tags: string[];
  introParagraph: string;
  sinceHeadline: string;
  bodyParagraphs: string[];
  awwwardsHeading: string;
  awwwardsCopy: string;
}

export interface TimelineEvent {
  id: string;
  period: string;
  title: string;
  context: string;
  highlight?: string;
  category: "education" | "engineering" | "award" | "community";
}

export interface CertificationItem {
  id: string;
  date: string;
  title: string;
  issuer: string;
  focus: string;
}

export interface ContactQuestionField {
  id: "name" | "email" | "message";
  question: string;
  placeholder: string;
  type: "text" | "email" | "textarea";
}

export interface ContactContentData {
  title: string;
  tags: string[];
  introCopy: string;
  questions: ContactQuestionField[];
  submitLabel: string;
  successMessage: string;
}
