export interface CaseStudyImage {
  src?: string;
  kind?: "image" | "video";
  loop?: boolean;
  unframed?: boolean;
  /** Neutral, unframed editorial media slot with reserved dimensions. */
  neutralPlaceholder?: boolean;
  width?: number;
  height?: number;
  /** Shows a video inside a desktop monitor frame. */
  frame?: "monitor";
  placeholder?: string;
  /** Cover image shown before a video plays. */
  poster?: string;
  alt: string;
  caption?: string;
  /** Overrides the gallery image classes, e.g. aspect ratio and fit. */
  imgClassName?: string;
}

export type CaseStudyBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered?: boolean; items: { lead?: string; text: string; evidence?: string; image?: CaseStudyImage }[] }
  | { type: "label"; text: string }
  | { type: "image"; image: CaseStudyImage }
  | { type: "quote"; text: string; author: string };

export interface CaseStudyContent {
  title: string;
  year: string;
  tags: string[];
  description: string;
  video?: { src?: string; poster?: string; mobile?: { src: string; poster?: string }; hasAudio?: boolean; caption?: string; alt: string; placeholder?: string; frame?: "laptop" };
  hero?: CaseStudyImage;
  role: string;
  roleLabel?: string;
  facts?: { label: string; value: string }[];
  tools: (string | { name: string; logo?: string })[];
  toolsNote?: string;
  /** Exact editorial sections, using the same layout and rendered-heading navigation. */
  sections?: { title: string; blocks: CaseStudyBlock[] }[];
  sectionTitles?: {
    problem?: string;
    process?: string;
    research?: string;
    decisions?: string;
    deliverables?: string;
    results?: string;
    reflections?: string;
  };
  overview?: string[];
  problem: string;
  problemCards?: { title: string; text: string }[];
  problemNote?: string;
  goals: string[];
  goalsIntro?: string;
  timeline: { date?: string; title: string; text: string; image?: CaseStudyImage }[];
  processText?: string[];
  processImages?: CaseStudyImage[];
  methods: { title: string; text: string; images?: CaseStudyImage[]; carousel?: boolean }[];
  methodsStacked?: boolean;
  methodsFlat?: boolean;
  research: string[];
  researchHighlightIndex?: number;
  researchImages?: CaseStudyImage[];
  decisions: { title: string; text: string; images?: CaseStudyImage[]; note?: string }[];
  decisionsFlat?: boolean;
  decisionsFooter?: string[];
  decisionsFooterImages?: CaseStudyImage[];
  hideDeliverables?: boolean;
  deliverables: string[];
  deliverablesIntro?: string;
  deliverablesNote?: string;
  deliverableImages?: CaseStudyImage[];
  links?: { label: string; href: string; pending?: boolean }[];
  linksNote?: string;
  results: string[];
  resultImages?: CaseStudyImage[];
  reflections: string[];
  reflectionQuote?: { text: string; author: string; afterParagraphIndex?: number };
  reflectionImages?: CaseStudyImage[];
  reflectionImagesFirst?: boolean;
  next?: { title: string; href: string };
}
