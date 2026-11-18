import type { CaseStudyContent } from "@/components/case-study/types";
import sportxHeroVideo from "@/assets/sportx-hero.webm.asset.json";
import sportxHeroPoster from "@/assets/sportx-hero-poster.png.asset.json";
import adminAnalytics from "@/assets/sportx-07-admin-analytics.png.asset.json";
import adminStudents from "@/assets/sportx-08-admin-students.png.asset.json";
import adminKnowledgeBase from "@/assets/sportx-09-admin-knowledge-base.png.asset.json";
import adminRecording from "@/assets/sportx-admin-laptop.mp4.asset.json";
import discoveryRecording from "@/assets/sportx-discover-vertical.mp4.asset.json";
import draftRecording from "@/assets/sportx-draft-vertical.mp4.asset.json";
import rehearsalRecording from "@/assets/sportx-rehearse-vertical.mp4.asset.json";
import dealRecording from "@/assets/sportx-deal-vertical.mp4.asset.json";
import endCard from "@/assets/sportx-end-card.png.asset.json";
import onboardingRecording from "@/assets/sportx-onboarding-vertical.mp4.asset.json";

export const sportx: CaseStudyContent = {
  title: "SPORTx Athlete Brand Studio",
  year: "2026",
  tags: ["UX Design", "Product Strategy", "AI/SaaS"],
  description:
    "How might we help student-athletes discover brand partnership and career opportunities, connect with the right contacts, and confidently pitch themselves, without the process feeling like paperwork?",
  video: {
    src: sportxHeroVideo.url,
    poster: sportxHeroPoster.url,
    alt: "Demo video of the SPORTx Athlete Brand Studio product, made by Sandrah Bosire",
    caption: "Demo video of SPORTx Athlete Brand Studio, made by Sandrah Bosire for this portfolio",
  },
  role: "UX Design Lead",
  tools: ["Figma", "Claude Code", { name: "Kiro" }],
  overview: [
    "Some college athletes have brands reach out to them and land deals. Most don’t. They’re left to work out NIL on their own: name, image and likeness, the rule change that lets student-athletes earn money from their personal brand through sponsorships, endorsements and partnerships.",
    "SPORTx is ASU’s sports innovation engine, based in the J. Orin Edson Entrepreneurship + Innovation Institute, where athletics, academia and industry meet. It brought a prototype to the ASU AI Cloud Innovation Center and asked us to turn it into an AI product that takes an athlete from “where do I even start?” to a first message sent to a real company. Along the way, it helps them build a professional brand, find NIL and career opportunities, and practice the conversations that follow.",
    "I was the UX Design Lead, working hand in hand with the product and development teams. My job was to make the first step feel small.",
  ],
  problem:
    "The athletes SPORTx mainly wants to reach don’t have agents. They’re the non-elite athletes, the majority, with the least access to NIL support. They have practice, class, and travel, and almost no spare time. When they go looking for help, they find it scattered: a policy on one site, a workbook on another, a portal somewhere else. Nothing tells them what to do next, who to contact, or what to say once they have a name. Program staff can’t close that gap one athlete at a time.\n\nSPORTx brought a prototype to show us what they envisioned for the AI tool. Its onboarding was a six-step wizard, and only the first three steps were functional. It showed us the direction. What it couldn’t show was how an athlete with a few minutes to spare would actually get from the first screen to a first message.",
  goalsIntro: "The scope set the bar: one place that guides athletes through NIL, career development, and networking, with ASU’s education and resources built in. The product had to:",
  goals: [
    "Help athletes find opportunities and contacts, and draft that first message with the assistance of AI",
    "Remember where each athlete left off",
    "Let them practice pitches and mock interviews",
    "Run as a chat-based progressive web app on a phone, an iPad, or a laptop",
    "Take a few minutes to onboard, not a few sittings",
  ],
  timeline: [
    { title: "April: the prototype walkthrough", text: "SPORTx walked us through their prototype, and I went through it screen by screen, counting the steps." },
    { title: "April to early May: from scope to requirements", text: "I turned the scope’s business goals into requirements the dev team could build from." },
    { title: "Weekly client calls, until handoff: the client in the loop", text: "We had weekly calls to review progress, and each design had to answer the same question: is this what you had in mind?" },
    { title: "Two weeks, three reviews: the redesign", text: "Three client reviews took the design from a conventional flow to a guided chat, then to an AI interview coach, with the admin dashboard added last." },
    { title: "Continuous: handoff", text: "I shared each part with the dev team as I finished it, ending with the Figma file, the requirements, the design rules, and a Figma Make mock-up that already had the front-end code." },
  ],
  methodsStacked: true,
  methodsFlat: true,
  methods: [
    {
      title: "Prototype audit",
      text: "Three of the prototype’s six onboarding steps were functional, so that’s where the audit stopped. The other three weren’t working yet.",
      images: [
        { alt: "Prototype onboarding screen 1", placeholder: "Screenshot of onboarding step 1" },
        { alt: "Prototype onboarding screen 2", placeholder: "Screenshot of onboarding step 2" },
        { alt: "Prototype onboarding screen 3", placeholder: "Screenshot of onboarding step 3" },
      ],
    },
    {
      title: "Stakeholder meetings",
      text: "Most of the research happened in weekly meetings with the SPORTx team, the AWS product manager and the dev team. The product manager ran them and I attended all of them. SPORTx’s own discovery notes say what they cared about: reliable contact data, AI that doesn’t sound generic, and athletes who have no time. They called mock interviews “super valuable” and wanted “quick setup, easy UI, instant results.”\n\nThe first design review added the rest. SPORTx pointed out that athletes might be on a phone or an iPad instead of a laptop, and suggested a progressive web app. We also talked about the age group of the athletes and how agentic AI has changed what people expect from an app. The chat came out of that conversation.",
    },
    { title: "What was missing", text: "I had no direct input from student-athletes. Everything here comes from the people who work with them. That comes back in Reflections." },
  ],
  research: [],
  decisions: [
    { title: "Wizard to guided chat", text: "The prototype’s onboarding was a six-step form. The first design review changed the question. Athletes already expect to talk to AI, so the form became a conversation, with tap-to-answer chips instead of fields.", images: [
    { src: onboardingRecording.url, kind: "video", alt: "Onboarding chat in the mock-up", caption: "Onboarding chat" },
    { src: discoveryRecording.url, kind: "video", alt: "Opportunity discovery in the mock-up", caption: "Opportunity discovery" },
    ] },
    { title: "One app for every device", text: "Athletes could be on a phone, an iPad or a laptop, so the product became a progressive web app. I designed for the phone first, then scaled the layout up.", images: [
    { alt: "SPORTx on a phone, an iPad and a laptop", placeholder: "SPORTx across phone, iPad and laptop", imgClassName: "aspect-[16/10]" },
    ] },
    { title: "Simpler status tracking", text: "Athletes see three states on every outreach: Draft, Sent, Deal Landed. Program staff see the same three as Drafting, Sent and Deals Landed, so they can tell at a glance who is still working on a message.", images: [
    { src: draftRecording.url, kind: "video", alt: "Outreach drafting in the mock-up", caption: "Outreach drafting" },
    { src: dealRecording.url, kind: "video", alt: "Deal status tracking in the mock-up", caption: "Deal status tracking" },
    ] },
    { title: "A trimmed interview coach", text: "SPORTx called mock interviews “super valuable”, so the coach stayed. The version we started from was an academic template with persona selection, fixed question sets and slide upload. I cut it to three steps: record a pitch, practice Q&A, review analytics. The client saw it for the first time in the third review.", images: [
    { src: rehearsalRecording.url, kind: "video", alt: "Interview coach in the mock-up", caption: "Interview coach" },
    ] },
    { title: "An admin view for program staff", text: "Athletes weren’t the only people who needed the product. Staff needed to see what was happening and steer the AI. I designed an admin dashboard with analytics, a student list and a knowledge base, and it’s built and in the product. The documents staff upload, such as NIL policies and outreach templates, guide what the AI suggests and drafts. That is guidance, not a compliance review. Formal NIL compliance review was outside the CIC’s scope.", images: [
    { src: adminRecording.url, kind: "video", alt: "Admin dashboard in the mock-up", caption: "Admin dashboard" },
    { src: adminAnalytics.url, alt: "Admin dashboard analytics tab showing the outreach pipeline", caption: "Analytics: the outreach pipeline", imgClassName: "h-auto border" },
    { src: adminStudents.url, alt: "Admin dashboard student list with search and sport filter", caption: "Students: search and filter athletes", imgClassName: "h-auto border" },
    { src: adminKnowledgeBase.url, alt: "Admin knowledge base where staff upload documents that guide the AI", caption: "Knowledge base: documents that guide the AI", imgClassName: "h-auto border" },
    ], note: "Screens shown are from the design file. Names and numbers are sample data." },
    { title: "Design rules", text: "A few rules held it together: ASU gold as the only accent color, no emojis in copy, and “Opportunity” as the only user-facing label." },
  ],
  hideDeliverables: true,
  deliverablesIntro: "By the end, the dev team had four things from me:",
  deliverables: [
    "A working mock-up built in Figma Make, with the front-end code already in it",
    "The Figma file with the screens",
    "The written requirements",
    "The design rules",
  ],
  deliverablesNote: "Screens shown are from the design file. Names and numbers are sample data.",
  links: [
    { label: "View Figma Prototype", href: "https://www.figma.com/make/QDgR8xZg3tLDHhH0xwDRlJ/SportX_Project_ChatVersion?fullscreen=1&t=wzBSBrfeMhcpnTGx-1&code-node-id=0-9" },
    { label: "View on GitHub", href: "https://github.com/ASUCICREPO/SportX" },
    { label: "Read the ASU CIC page", href: "https://cic.asu.edu/challenges/sportx-connect-asu" },
  ],
  results: [
    "The client responded strongly to the final design. The product isn’t live yet, so there’s no usage to report.",
    "The scope says what success will look like: athletes finishing onboarding, coming back for more sessions, and starting outreach conversations. None of that can be measured until athletes use it. Next come testing with student-athletes, and a partnership with the Maricopa Chamber of Commerce to bring more brands onto the platform.",
    "The athletes haven’t tried it yet. That’s the test that counts.",
  ],
  reflections: [
    "The scope assumed athletes would give feedback throughout. They didn’t. Everything I learned about athletes came from the people who work with them, and I designed for athletes without sitting down with one. Next time I’d get them into the first design review, not only the stakeholders.",
    "I’d keep the weekly reviews. Showing work every week meant I was never designing for long without the client telling me whether it matched what they wanted.",
    "A design the client believes in isn’t the same as a design athletes can use. Only the second one counts.",
  ],
  next: { title: "Petroglyph Analyzer", href: "/case-studies/cda-petroglyph" },
  reflectionImagesFirst: true,
  reflectionImages: [
    { src: endCard.url, alt: "SPORTx end card with Arizona State University and AI Cloud Innovation Center logos, designed with Figma and Claude Code, powered by AWS" },
  ],
};
