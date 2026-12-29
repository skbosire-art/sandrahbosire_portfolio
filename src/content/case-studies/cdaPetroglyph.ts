import type { CaseStudyContent } from "@/components/case-study/types";
import { petroglyph } from "@/content/case-studies/petroglyph";
import demo from "@/assets/petroglyph-demo.mp4.asset.json";
import demoPoster from "@/assets/petroglyph-demo.jpg.asset.json";
import mobileDemo from "@/assets/petroglyph-demo-vertical.mp4.asset.json";
import mobilePoster from "@/assets/petroglyph-demo-vertical.jpg.asset.json";

export const cdaPetroglyph: CaseStudyContent = {
  title: "Petroglyph Analyzer",
  year: petroglyph.timeline,
  tags: ["UX Design", "AI Product", "Research Tool"],
  description:
    "How might we help archaeologists review hundreds of petroglyph panels with AI, without the interface ever telling them what a carving means?",
  video: {
    alt: "Demo video of Petroglyph Analyzer",
    src: demo.url,
    poster: demoPoster.url,
    mobile: { src: mobileDemo.url, poster: mobilePoster.url },
    hasAudio: true,
    frame: "laptop",
  },
  hero: {
    alt: "Petroglyph Analyzer review screen",
    placeholder: "Add hero image: Petroglyph Analyzer review screen",
  },
  role: `${petroglyph.role} on the ASU AI Cloud Innovation Center team, powered by AWS. I started on the design work, then took over as lead around the midpoint when the original lead designer moved to other work. I worked remotely, 10 hours apart from the team.`,
  roleLabel: "Role",
  tools: ["Figma", "AWS", "Amazon SageMaker", "Amazon Bedrock", "Claude"],
  toolsNote:
    "Figma. I worked with a cloud developer, a second designer, CDA archaeologists and data specialists. The tool runs on AWS: SageMaker and Amazon Bedrock.",
  facts: [
    { label: "Timeline", value: petroglyph.timeline },
    {
      label: "Impact",
      value: `${petroglyph.outcome} Per the ASU blog, review time per panel dropped from about 30 minutes to about 5. That is a team result, not a measure of my design alone.`,
    },
  ],
  sectionTitles: {
    research: "Discovery & Research",
    decisions: "Iterative Design & Architecture",
    results: "Final Solution & Prototypes",
    reflections: "Reflections & Outcomes",
  },
  problem: "",
  goals: [],
  timeline: [],
  methods: [],
  research: [
    "The Center for Digital Antiquity documents thousands of petroglyphs. Coding one panel by hand took about 30 minutes, and the results varied between field teams because the coding schema is complex. Photos came in faster than anyone could process them.",
    "I talked with CDA archaeologists, field researchers, and the data analysts and curators who manage the records in tDAR. Much of the rest came from stakeholder meetings and sprint reviews. I also learned the system itself. The cloud developer onboarded me and walked me through the architecture, so I understood what the tool could actually do before I designed around it.",
    "The hardest problem was not speed. It was keeping the interface descriptive and never interpretive. These are living Indigenous cultural materials. If a screen says 'sun symbol', the tool has made a claim about meaning.",
    "I had no patterns to borrow. People have mental models for ride apps and food orders. Nobody has one for petroglyphs. Taking over from the original lead designer at the midpoint meant learning the domain and the design at the same time.",
  ],
  researchHighlightIndex: 2,
  decisionsFlat: true,
  decisions: [
    {
      title: "From one panel to batch",
      text: "The first version took one panel at a time. Researchers told me they usually work with many images and that uploading one by one would be tedious.\n\nI redesigned it around batch upload. The final tool handles batches of 75 to 300 panels.",
      images: [
        {
          kind: "video",
          alt: "Batch upload flow",
          placeholder: "Add video or screenshot: batch upload flow (75 to 300 panels)",
        },
      ],
    },
    {
      title: "Human editing as a backstop",
      text: "The model can make mistakes or hallucinate, so I added editing. Researchers can correct any result and flag poor segmentation.\n\nAn expert always has the last word.",
      images: [
        {
          kind: "video",
          alt: "Review and edit flow",
          placeholder: "Add video or screenshot: review, edit, and flag segmentation flow",
        },
      ],
    },
    {
      title: "Keep the language descriptive",
      text: "I used neutral wording and took the CDA's coding schema as the only vocabulary.\n\nVisible limits state what the tool does not do.",
      images: [
        {
          alt: "Descriptive CDA schema wording and visible limits",
          placeholder: "Add screenshot: neutral CDA schema vocabulary and visible limits",
        },
      ],
    },
  ],
  decisionsFooter: [
    "The architecture shaped the flow. Per the blog, a custom YOLOv8 model on Amazon SageMaker segments each glyph, and Claude on Amazon Bedrock classifies each cropped instance against the CDA schema. Corrections feed a retraining loop. The cloud developer's walkthroughs helped me design the review step around what the model could and could not return.",
  ],
  decisionsFooterImages: [
    {
      alt: "Before and after screens and flow diagram",
      placeholder: "Add before and after screens, and the flow diagram",
    },
  ],
  hideDeliverables: true,
  deliverables: [],
  links: [
    { label: "View Figma Prototype", href: "#", pending: true },
    { label: "View on GitHub", href: "#", pending: true },
    { label: "Read the ASU blog post", href: "https://cic.asu.edu/challenges/petroglyph-analyzer-cda" },
  ],
  linksNote: "Links pending",
  results: [
    "The Petroglyph Analyzer lets a researcher upload a batch of panel images, review what the model found, correct it, and flag anything that needs retraining. My work was the experience around the models: the upload flow, the review and edit screens, and the wording that keeps the output descriptive.",
    "Before handoff I walked researchers through the prototype and took their feedback. That was a walkthrough, not formal usability testing.",
  ],
  resultImages: [
    { alt: "Batch upload screenshot", placeholder: "Add screenshot: batch upload" },
    { alt: "Review and edit screenshot", placeholder: "Add screenshot: review and edit" },
  ],
  reflections: [
    "Per the ASU blog, the team reports review time per panel dropping from about 30 minutes to about 5. It also reports about $530 a month saved on idle GPU cost and about 50% lower classification cost with batch inference. Those figures come from the team's engineering, not from a study of my design.",
    "CIC projects usually take two months. This one ran from March to July because of how sensitive and complex the work was. I loved it. Designing a system for a domain with no templates taught me more than any polished consumer app.",
    "If I did it again, I would get into the architecture earlier and document the design decisions more formally for handoff. The next step is to test it with researchers on a real batch, not only a walkthrough.",
  ],
  reflectionQuote: {
    text: '"The team at AI CIC pulled it together in a remarkably collaborative, efficient, and transparent manner."',
    author: "Preservation Anthropologist, Archaeology Southwest",
    afterParagraphIndex: 0,
  },
  reflectionImages: [
    { alt: "Petroglyph Analyzer closing image", placeholder: "Add closing image or end card" },
  ],
  reflectionImagesFirst: false,
  next: { title: "Development Process Navigator", href: "/case-studies/dpn" },
};