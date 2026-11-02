import type { CaseStudyContent } from "@/components/case-study/types";
import coverAsset from "@/assets/lasercraft-manual-cover-cropped.png.asset.json";
import layersAsset from "@/assets/lasercraft-pooh-layers.jpg.asset.json";
import layerAsset from "@/assets/lasercraft-pooh-layer.jpg.asset.json";
import assembledAsset from "@/assets/lasercraft-pooh-assembled.jpg.asset.json";
import design1Asset from "@/assets/lasercraft-design-1.png.asset.json";
import design2Asset from "@/assets/lasercraft-design-2.png.asset.json";
import design3Asset from "@/assets/lasercraft-design-3.png.asset.json";
import design4Asset from "@/assets/lasercraft-design-4.png.asset.json";

export const lasercraft: CaseStudyContent = {
  title: "LaserCraft: from flat to form",
  year: "2025",
  tags: ["Technical Documentation", "Information Design", "Research"],
  description:
    "How might we help a first-time student walk up to the Makerspace laser cutter, finish a safe cut, and know which material to choose when a flat design needs to become a 3D object?",
  hero: {
    src: coverAsset.url,
    alt: "Intro to Laser Cutting manual for the ASU Makerspace at Hayden Library, written by Sandrah Bosire, shown on two tablet screens",
  },
  role: "Technical writer, researcher and information designer. I rebuilt the manual for my TWC501 technical communication course at ASU.",
  tools: ["Universal Laser Systems 75W CO2 cutter", "Adobe Illustrator", "Universal Control Panel"],
  problem:
    "The original manual was a set of photographed printouts. Most of the facts were there. The problem was finding them at the moment a beginner needs them. Four problems kept coming up:",
  problemCards: [
    { title: "Safety was hard to scan", text: "The fire rules sat in one dense block of text, easy to skim past." },
    { title: "Software steps did not match students", text: "The steps leaned on screenshots that did not match the software students actually use." },
    { title: "Plenty on what was safe, little on what suited a project", text: "The original listed safe and dangerous materials, but not which material fit a project." },
    { title: "Machine and control panel steps were unclear", text: "Beginners had to decode the control panel and focus view from small screenshots." },
  ],
  goals: [
    "Help a first-time student finish a safe cut.",
    "Help them choose the right material when a flat design needs to become a 3D object.",
  ],
  timeline: [
    { title: "Use the machine", text: "I used the laser cutter myself and wrote down every spot where I got stuck." },
    { title: "Interview", text: "I interviewed the Makerspace Director, Victor Surovec, along with students and staff." },
    { title: "Compare makerspaces", text: "I visited other makerspaces across ASU to see how their manuals handled the same machine." },
    { title: "Rebuild the manual", text: "I restructured safety, materials, file setup and machine setup." },
    { title: "Build from the manual", text: "I followed my own steps to cut layered Winnie the Pooh reliefs." },
  ],
  processText: [
    "The layered build started in Illustrator. These spreads show the cut files behind the wooden piece. Red paths mark the cut lines, blue paths carry the scenes.",
  ],
  processImages: [
    { src: design4Asset.url, alt: "Illustrator spread with red outlines: the left panel is a solid outer bear silhouette, the right panel adds several interior cutout window paths", caption: "Outer shell and window cut paths" },
    { src: design1Asset.url, alt: "Two Winnie the Pooh silhouettes side by side, each drawn as a red cut outline with interior window cut paths", caption: "Cut lines and peek-through windows" },
    { src: design3Asset.url, alt: "Illustrator spread with red dielines and blue line art: Winnie the Pooh, Piglet, Tigger and Eeyore resting together above, the same group riding a toy train below", caption: "Scene layer: resting together and the toy train" },
    { src: design2Asset.url, alt: "Illustrator spread with red dielines and blue line art: Winnie the Pooh, Piglet and Tigger in a hot air balloon basket above, Pooh on a tricycle carrying Piglet below", caption: "Scene layer: hot air balloon and tricycle" },
  ],
  methods: [
    { title: "Hands-on walkthrough", text: "I used the cutter as a new user and logged every point of friction." },
    { title: "Stakeholder interviews", text: "The Makerspace Director, students and staff." },
    { title: "Makerspace comparison", text: "Visits to other ASU makerspaces to compare their manuals." },
    { title: "Feasibility report and white paper", text: "Material comparison and a review of published cut parameter studies." },
  ],
  research: [
    "To decide which material the manual should recommend for 3D builds, I wrote a feasibility report comparing acrylic, wood, pressboard and cork on cut quality, durability, ease of use and safety. The evidence was an interview and a material demonstration with the Makerspace Director, the manufacturer's guide, and makerspace and community guides. Acrylic ranked first, wood second, pressboard best for prototyping and cork best for decoration.",
    "I also wrote a white paper that pulls together published studies on focal position, power and speed for wood and acrylic. Its parameter ranges are starting points to test on the machine, not settings I verified.",
  ],
  decisions: [
    { title: "Sort materials by risk", text: "I split materials into a green safe table and a red dangerous table. Each hazard keeps its cause and consequence, so users learn why, not just what." },
    { title: "Teach the software path students use", text: "I rebuilt file setup as a numbered Illustrator walkthrough. It covers document size, 0.001 pt strokes, text converted to outlines, grayscale images and print settings, each with a screenshot." },
    { title: "Show the machine, then the software", text: "I added labeled machine anatomy, a controls guide and a Universal Control Panel walkthrough. Photos of the red pointer landing on the material help beginners match the screen to the machine." },
    { title: "Build from my own manual", text: "I followed the revamped steps to make the layered pieces. The builds gave me a way to check the manual and the material research against real cuts." },
  ],
  deliverables: [
    "An 18-page manual that walks a beginner through safety, materials, file setup, machine setup and the first cut",
    "A feasibility report on materials for 3D builds, as an appendix",
    "A white paper on cut parameters for wood and acrylic, as an appendix",
    "Layered Winnie the Pooh reliefs in wood and in white and black acrylic",
  ],
  deliverableImages: [
    { src: layerAsset.url, alt: "A single laser-cut wooden layer of Winnie the Pooh eating from a honey pot, black outline against white fill", caption: "One layer on its own", imgClassName: "aspect-[3/4] object-cover" },
    { src: layersAsset.url, alt: "Four flat laser-cut wooden Winnie the Pooh layers laid out on carpet, each engraved with a different scene", caption: "Four flat wood cuts, one scene each", imgClassName: "aspect-[3/4] object-cover" },
    { src: assembledAsset.url, alt: "The assembled multi-layer wooden Winnie the Pooh piece, stacked so the engraved scenes read as one figure with depth", caption: "Stacked, the wood layers read as one figure with depth", imgClassName: "aspect-[3/4] object-cover" },
  ],
  results: [
    "The ASU Makerspace at Hayden Library adopted the revamped Intro to Laser Cutting manual.",
    "The artwork started from a template, so the character designs are Disney's and the starting file is not mine. My work was the build. I reworked the cut paths and layer order for the 75W cutter, added and edited engraved details, color coded the cut and engrave lines, and chose the materials and tuned the settings.",
    "Built to test the manual and the material research. Not a user test.",
  ],
  reflections: [
    "If I rebuilt it, I would group safety by moment: before you cut, while the laser runs, and if something goes wrong. Then I would repeat the fire steps next to the Start button, where a beginner actually needs them.",
    "The manual teaches the 2D workflow. The feasibility report points toward 3D, and my layered builds are the first physical test of it. The next version should add a section on layered and assembled builds, using the material ranking as its guide.",
  ],
  next: { title: "Design Through the Decades", href: "/case-studies/design-through-decades" },
};
