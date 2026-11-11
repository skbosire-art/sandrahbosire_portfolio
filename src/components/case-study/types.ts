export interface CaseStudyImage {
  src: string;
  alt: string;
  caption?: string;
  /** Overrides the gallery image classes, e.g. aspect ratio and fit. */
  imgClassName?: string;
}

export interface CaseStudyContent {
  title: string;
  year: string;
  tags: string[];
  description: string;
  video?: { src: string; poster?: string; caption?: string; alt: string };
  hero?: CaseStudyImage;
  role: string;
  tools: string[];
  problem: string;
  problemCards?: { title: string; text: string }[];
  problemNote?: string;
  goals: string[];
  timeline: { date?: string; title: string; text: string }[];
  processText?: string[];
  processImages?: CaseStudyImage[];
  methods: { title: string; text: string }[];
  research: string[];
  researchImages?: CaseStudyImage[];
  decisions: { title: string; text: string }[];
  deliverables: string[];
  deliverableImages?: CaseStudyImage[];
  links?: { label: string; href: string }[];
  results: string[];
  resultImages?: CaseStudyImage[];
  reflections: string[];
  reflectionImages?: CaseStudyImage[];
  next?: { title: string; href: string };
}
