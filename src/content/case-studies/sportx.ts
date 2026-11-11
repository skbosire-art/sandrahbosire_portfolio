import type { CaseStudyContent } from "@/components/case-study/types";
import sportxHeroVideo from "@/assets/sportx-hero.webm.asset.json";
import sportxHeroPoster from "@/assets/sportx-hero-poster.png.asset.json";
import adminAnalytics from "@/assets/sportx-07-admin-analytics.png.asset.json";
import adminStudents from "@/assets/sportx-08-admin-students.png.asset.json";
import adminKnowledgeBase from "@/assets/sportx-09-admin-knowledge-base.png.asset.json";

export const sportx: CaseStudyContent = {
  title: "SportX Athlete Brand Studio",
  year: "2026",
  tags: ["UX Design", "Product Strategy", "AI/SaaS"],
  description:
    "How might we help student-athletes discover brand partnership and career opportunities, connect with the right contacts, and confidently pitch themselves, without the process feeling like paperwork?",
  video: {
    src: sportxHeroVideo.url,
    poster: sportxHeroPoster.url,
    alt: "Demo video of the SportX Athlete Brand Studio product, made by Sandrah Bosire",
    caption: "Demo video of SportX Athlete Brand Studio, made by Sandrah Bosire for this portfolio",
  },
  role: "UX Design Lead. I owned the information architecture, flows, screens and copy end to end.",
  tools: ["Figma Make", "Amazon Bedrock", "ASU/CIC infrastructure"],
  problem:
    "The existing prototype had six onboarding screens for what was meant to be fast, simple entry. The client wanted speed and simplicity.",
  goals: [
    "Help student-athletes discover brand partnership and career opportunities.",
    "Connect them with the right contacts.",
    "Help them pitch themselves with confidence, without it feeling like paperwork.",
  ],
  timeline: [
    { title: "Prototype audit", text: "A solo click-through audit, counting every screen and field in onboarding." },
    { title: "Stakeholder review", text: "I walked the findings through with the cloud developer, a teammate and the wider CIC team." },
    { title: "Redesign", text: "Guided chat onboarding, simpler status tracking and a trimmed interview coach." },
    { title: "Admin dashboard", text: "Analytics, a student list and a knowledge base for program staff." },
  ],
  methods: [
    { title: "Prototype audit", text: "Counted every screen and field in the onboarding flow." },
    { title: "Stakeholder meetings", text: "Checked and sharpened findings with the cloud developer, a teammate and the CIC team." },
  ],
  research: [
    "The audit found six screens for what was meant to be fast, simple entry. Against the client's direction toward speed and simplicity, the gap was clear.",
    "This phase was an audit and stakeholder meetings. I had no direct input from student-athletes. That gap comes back in Reflections.",
  ],
  decisions: [
    { title: "Wizard → Guided Chat", text: "Replaced the 6-screen form wizard with a chat-only onboarding experience using inline chip answers." },
    { title: "Simplifying Status", text: "Reduced outreach tracking to three states: Draft, Sent, Deal Landed." },
    { title: "Cutting the Interview Coach", text: "The interview coach started as an inherited academic template with persona selection, fixed question sets and slide upload. I cut it down to a three-step flow: record a pitch, practice Q&A, and review analytics." },
    { title: "An admin view for program staff", text: "Staff needed to see the program and steer the AI, not only the athletes. I designed an admin dashboard with three parts: analytics on the outreach pipeline, a list of student-athletes, and a knowledge base." },
    { title: "Design rules across the product", text: "ASU gold as the single accent color, a mobile-first layout, no emojis in copy, and 'Opportunity' as the only user-facing label." },
  ],
  deliverables: [
    "Guided chat onboarding with tap-to-answer chips, replacing the six-screen wizard",
    "Opportunity discovery with the right contacts, outreach drafting, and pitch tracking as Draft, Sent or Deal Landed",
    "An interview coach to record a pitch, practice Q&A and review analytics",
    "An admin dashboard with analytics, a student list and a knowledge base. Documents staff upload, such as NIL compliance policies, outreach templates and partnership guidelines, shape discovery results, outreach drafts and compliance behavior.",
  ],
  deliverableImages: [
    { src: adminAnalytics.url, alt: "Admin dashboard analytics tab showing the outreach pipeline", caption: "Analytics: the outreach pipeline", imgClassName: "h-auto border" },
    { src: adminStudents.url, alt: "Admin dashboard student list with search and sport filter", caption: "Students: search and filter athletes", imgClassName: "h-auto border" },
    { src: adminKnowledgeBase.url, alt: "Admin knowledge base where staff upload documents that guide the AI", caption: "Knowledge base: documents that guide the AI", imgClassName: "h-auto border" },
  ],
  links: [
    { label: "View Figma Prototype", href: "https://www.figma.com/make/QDgR8xZg3tLDHhH0xwDRlJ/SportX_Project_ChatVersion?fullscreen=1&t=wzBSBrfeMhcpnTGx-1&code-node-id=0-9" },
    { label: "View on GitHub", href: "https://github.com/ASUCICREPO/SportX" },
    { label: "Read the ASU CIC page", href: "https://cic.asu.edu/challenges/sportx-connect-asu" },
  ],
  results: [
    "The client responded strongly to the final design. The product is not live yet, so I cannot report usage.",
    "The next steps are testing with student-athletes and a partnership with the Maricopa Chamber of Commerce to bring more brands onto the platform for NIL deals.",
    "Screens shown are from the design file. Names and numbers are sample data.",
  ],
  reflections: [
    "If I started over, I would get student-athletes into the room during Discovery, not only stakeholders. Their friction points would have shaped the onboarding redesign sooner. I designed for them without ever sitting down with one.",
  ],
  next: { title: "Petroglyph Analyzer", href: "/case-studies/cda-petroglyph" },
};
