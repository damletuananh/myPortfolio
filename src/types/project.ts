import type { MediaAsset } from "./site";

export type LayoutStyle = 1 | 2 | 3 | 4 | 5 | 6;

export interface AwardItem {
  id: string;
  title: string;
  count: string;
  category?: string;
}

export interface CaseStudyAwardEntry {
  title: string;
  organization: string;
  year?: string;
}

export type CaseStudyBlock =
  | {
      type: "fullscreen169";
      media: MediaAsset;
      caption?: string;
    }
  | {
      type: "text";
      heading: string;
      paragraphs: string[];
    }
  | {
      type: "imageText";
      media: MediaAsset;
      align?: "left" | "right";
      aspect169?: boolean;
      heading: string;
      paragraphs: string[];
    }
  | {
      type: "split5050";
      left: MediaAsset;
      right: MediaAsset;
    }
  | {
      type: "mobileShowcase";
      screens: MediaAsset[];
      darkSurface?: boolean;
    }
  | {
      type: "awards";
      heading: string;
      awards: CaseStudyAwardEntry[];
    };

export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  titleLines: string[];
  client: string;
  role: string;
  services: string[];
  tags: string[];
  year: string;
  summary: string;
  featured: boolean;
  layoutStyle: LayoutStyle;
  primaryMedia: MediaAsset;
  secondaryMedia?: MediaAsset;
  delaySecondary?: number;
  designCredit?: string;
  liveUrl?: string;
  caseStudyBlocks: CaseStudyBlock[];
}
