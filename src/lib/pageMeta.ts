import { designThroughDecades } from "@/content/case-studies/designThroughDecades";
import { lasercraft } from "@/content/case-studies/lasercraft";
import { sportx } from "@/content/case-studies/sportx";
import { arizonaScienceCenter } from "@/content/case-studies/arizonaScienceCenter";

export const SITE_NAME = "Sandrah Bosire";
export const DEFAULT_DESCRIPTION = "Portfolio showcasing UX design and research work, with case studies and contact information";

const caseStudies: Record<string, { title: string; description: string }> = {
  "/case-studies/arizona-science-center": { title: arizonaScienceCenter.title, description: arizonaScienceCenter.description },
  "/case-studies/design-through-decades": { title: designThroughDecades.title, description: designThroughDecades.description },
  "/case-studies/lasercraft": { title: lasercraft.title, description: lasercraft.description },
  "/case-studies/shambatech": { title: "ShambaTech", description: "How might we utilize IoT and cloud services to instill confidence in farmers when monitoring their crops?" },
  "/case-studies/shambatech-iot": { title: "ShambaTech IoT", description: "How might we use low-cost IoT hardware and cloud services to give people reliable, remote control over scarce resources, first water in the home, then crops on the farm?" },
  "/case-studies/de-jure": { title: "De Jure Website", description: "How might we develop a dedicated website for De Jure that establishes an independent online presence from the World Bank's main page to effectively communicate the organization's mission and achievements?" },
  "/case-studies/e-masomo": { title: "E-Masomo", description: "How might we address the issues concerning engagement of lecturers and instructors in the virtual classroom environment in order to enhance the interactive nature of online learning to mitigate the impact of the COVID-19 pandemic on students' educational experiences?" },
  "/case-studies/water-pumping": { title: "Automated Water Pumping System", description: "How might we use IoT to automate home water pumping system in order to conserve water and electricity?" },
  "/case-studies/sportx": { title: sportx.title, description: sportx.description },
  "/case-studies/cda-petroglyph": { title: "Petroglyph Analyzer", description: "How might we help archaeologists review hundreds of petroglyph panels with AI, without the interface ever telling them what a carving means?" },
  "/case-studies/dpn": { title: "Development Process Navigator", description: "How might we help business students see a development process, not just read about it, so they can practice it in class?" },
};

/** Trims text to about max characters at a word boundary. */
export const trimDescription = (text: string, max = 155) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:]$/, "") + "...";
};

export const getPageMeta = (path: string) => {
  const p = path.replace(/\/+$/, "") || "/";
  if (p === "/") return { title: "Sandrah Bosire | UX Design, Research and AI Product Portfolio", description: DEFAULT_DESCRIPTION };
  if (p === "/about") return { title: `About | ${SITE_NAME}`, description: DEFAULT_DESCRIPTION };
  if (p === "/contact") return { title: `Contact | ${SITE_NAME}`, description: DEFAULT_DESCRIPTION };
  if (p === "/case-studies") return { title: `Case Studies | ${SITE_NAME}`, description: DEFAULT_DESCRIPTION };
  const cs = caseStudies[p];
  if (cs) return { title: `${cs.title} | ${SITE_NAME}`, description: trimDescription(cs.description) };
  return { title: SITE_NAME, description: DEFAULT_DESCRIPTION };
};
