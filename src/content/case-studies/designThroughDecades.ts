import type { CaseStudyContent } from "@/components/case-study/types";
import indesignImage from "@/assets/dtd-indesign.png";
import lichtensteinImage from "@/assets/dtd-lichtenstein.jpeg";
import thinkerImage from "@/assets/dtd-thinker.jpeg";

export const designThroughDecades: CaseStudyContent = {
  title: "Design through the decades",
  year: "2025",
  tags: ["UX Research", "UI Design", "Editorial Design"],
  description:
    "Design Through the Decades is a collaborative publication on the evolution of design. I chose one artist, Mr. Brainwash, researched his work, and presented my findings through writing and visual design.",
  hero: {
    src: "/lovable-uploads/efa8d10c-d8fa-44fb-a57d-1104f70b188b.png",
    alt: "Magazine cover page titled 'Mr. Brainwash,' featuring his signature vibrant, graffiti-style artwork and a customized logo integrated into the design.",
  },
  role: "UX Researcher & Editorial Designer",
  tools: ["Adobe InDesign", "Photoshop", "Illustrator"],
  problem:
    "Each student chose a unique figure from an approved list and produced a research article, logo and magazine layout that captured that figure's work. I chose Mr. Brainwash (Thierry Guetta) because his approach to art is inclusive. The challenge was to turn an academic research paper into scholarly content that honors his belief that \"art is for everyone.\"",
  goals: [
    "Write a 1,200 to 1,500 word APA research article on Mr. Brainwash.",
    "Design a typographic logo for Design Through the Decades.",
    "Lay out an 18-page magazine that blends research and visual design.",
  ],
  timeline: [
    { date: "September", title: "Research Paper", text: "Conducted extensive literature review and research on Mr. Brainwash" },
    { date: "October", title: "Logo Design", text: "Created custom typographic logo variations for Design Through the Decades" },
    { date: "October - November", title: "Magazine Design", text: "Designed and finalized 18-page magazine spread with unique layouts" },
  ],
  processText: [
    "I started with research and writing. After two editors reviewed my article, I moved to visual design. I built the logo first, then applied it to a series of cover and back page concepts on distinct grid systems.",
  ],
  processImages: [
    {
      src: indesignImage,
      alt: "Sample InDesign workspace showing the layered process used to build the magazine layout, including visible panels for text, images, and graphic elements.",
    },
  ],
  methods: [
    { title: "Literature Review", text: "Gallery archives, interviews and critical reviews of his major exhibitions." },
    { title: "Field Visit", text: "Photographed installations at the Mr. Brainwash Museum in Los Angeles." },
  ],
  research: [
    "The museum visit showed me how he uses color, layering, scale and typography to invite people into his art. His remakes of famous works, such as a full wall of Mona Lisa variations and the Great Wave of Kanagawa, showed his push to make art accessible to everyone.",
  ],
  researchImages: [
    {
      src: lichtensteinImage,
      alt: "Life-size installation inspired by Roy Lichtenstein's Living Room, designed with bold black outlines, Ben-Day dots, and bright pop-art colors. Sandrah Bosire is seated on the patterned sofa within the cartoon-like room, surrounded by stylized furniture and graphic decor that recreate the iconic Lichtenstein interior.",
    },
  ],
  decisions: [
    { title: "Five logo variations", text: "I tested several typefaces to show design evolution and match his layered style." },
    { title: "A different grid for each cover", text: "Five front and back cover options let me compare hierarchy, image placement and type flow." },
    { title: "A distinct layout per spread", text: "Each spread got its own layout to keep a visual rhythm and guide the reader." },
    { title: "Logo inside the cover art", text: "I placed the logo in the cover image, echoing his life-size installations that you step into." },
  ],
  deliverables: [
    "A 1,200 to 1,500 word scholarly article in APA format",
    "Five typographic logo variations",
    "Five front and back cover variations",
    "A complete 18-page magazine",
  ],
  deliverableImages: [
    {
      src: "/lovable-uploads/b9c04ecf-e970-474f-a519-6aeb4c6deffe.png",
      alt: "A man seated and reading a copy of Mr. Brainwash's Design Through the Decades magazine.",
    },
  ],
  results: [
    "I refined alignment, spacing and balance across every spread. The final magazine was high fidelity and consistent in typography, tone and rhythm, while each spread still felt varied.",
  ],
  resultImages: [
    {
      src: "/lovable-uploads/17d7b859-8078-4734-9ab8-1b235e7789d5.png",
      alt: "Sample pages from the Mr. Brainwash: Design Through the Decades magazine, showing a mix of typography, and graphics across the spreads.",
    },
  ],
  reflections: [
    "I would bring in design critique sessions earlier. After many hours on the details, my own view of the work blurred. Fresh eyes earlier would have caught flaws sooner and tied my design choices more closely to the wider design movements.",
  ],
  reflectionImages: [
    {
      src: thinkerImage,
      alt: "A white sculpture styled after Rodin's The Thinker sits inside a display case, holding an open book titled 'How to Get Control of Your Time and Your Life,' with a retro blue Hitachi television placed at its base. Behind the sculpture, a gallery wall is filled with multiple framed pop-art portraits in Mr. Brainwash's signature style.",
    },
  ],
  next: { title: "LaserCraft", href: "/case-studies/lasercraft" },
};
