import type { CaseStudyContent } from "@/components/case-study/types";

export const dpn: CaseStudyContent = {
  title: "Development Process Navigator",
  year: "2026, ongoing",
  tags: ["UX Design", "EdTech", "Product Spec"],
  description:
    "How might we help business students see a development process, not just read about it, so they can practice it in class?",
  video: {
    alt: "Demo video of Development Process Navigator",
    placeholder: "Add demo video: Development Process Navigator walkthrough",
    frame: "laptop",
  },
  hero: {
    alt: "Development Process Navigator hero image",
    placeholder: "Add hero image: Development Process Navigator",
  },
  role: "UX and requirements lead on the ASU Cloud Innovation Center team. I designed the interface, wrote the requirements and UI/UX spec, and wrote the instructor guide for handoff.",
  roleLabel: "Role",
  tools: ["Figma Make", "Software Requirements Specification", "UI/UX Spec", "Instructor User Guide"],
  toolsNote:
    "Figma Make, a software requirements specification, a UI/UX spec and an instructor user guide. A browser-based drag-and-drop tool for ASU's W. P. Carey School of Business.",
  facts: [
    { label: "Timeline", value: "2026, ongoing" },
    {
      label: "Impact",
      value:
        "Lecturers and students used the tool live in a real class session, and client and instructor feedback was positive. A Part 2 redesign is in progress.",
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
    "W. P. Carey wanted students to understand a development process by working with it. Slides and text describe the stages. They do not let a student try to order them or place the work that belongs in each one.",
    "We started with a card sorting day. Stakeholders came in to brainstorm with us, sorting process stages and activities into groups. That session shaped the solution and set the tool's two activities.",
    "After the tool was built, we attended a live class session while lecturers and students used it. Two things stood out. Some students got stuck on the drag and drop itself. Others got stuck on the content, the process stages they did not yet understand.",
  ],
  researchHighlightIndex: 2,
  decisionsFlat: true,
  decisions: [
    {
      title: "Two activities, one flow",
      text: "The card sorting day gave us two activities. Students order the stages of a development process, then match items to the stages they belong to.\n\nEach activity builds on the one before it.",
      images: [
        {
          kind: "video",
          alt: "Ordering and matching activities walkthrough",
          placeholder: "Add video: ordering and matching activities walkthrough",
        },
      ],
    },
    {
      title: "Specs the build could follow",
      text: "I wrote a software requirements specification and a UI/UX spec ready for Figma Make.\n\nThe goal was that the team and the client read the same plan.",
      images: [
        {
          alt: "Software requirements and UI/UX spec",
          placeholder: "Add screenshot: software requirements and UI/UX spec",
        },
      ],
    },
    {
      title: "Handoff for instructors",
      text: "I wrote an instructor user guide so lecturers could run the exercise without us in the room.\n\nInstructors were part of the design, not only users of it.",
      images: [
        {
          alt: "Instructor user guide",
          placeholder: "Add screenshot: instructor user guide",
        },
      ],
    },
  ],
  decisionsFooter: [
    "The live class session turned into the brief for Part 2. We are redesigning with the stakeholders now, and the work covers four areas: fixing the drag and drop issues, clearer content and guidance for students, features for instructors, and new activities.",
  ],
  hideDeliverables: true,
  deliverables: [],
  links: [
    {
      label: "View Figma Prototype",
      href: "https://www.figma.com/make/57IwG1mqzyGLHA3xM4dQuR/Development--Process-Navigator?fullscreen=1&t=GYJrIKDHQ9vXsM0Z-1&code-node-id=0-9",
    },
    {
      label: "View on GitHub",
      href: "https://github.com/ASUCICREPO/Development-Process-Navigator",
    },
  ],
  results: [
    "The Development Process Navigator is a browser-based drag-and-drop tool. In the first activity a student puts the stages of a development process in order. In the second, they match items to the stages they belong to. Lecturers run it in class with the instructor guide.",
  ],
  resultImages: [
    { alt: "Ordering activity screenshot", placeholder: "Add screenshot: ordering activity" },
    { alt: "Matching activity screenshot", placeholder: "Add screenshot: matching activity" },
    { alt: "Card sorting board and spec pages", placeholder: "Add card sorting board and spec pages" },
  ],
  reflections: [
    "Lecturers and students used the tool live in a real class, and the client and instructors gave positive feedback. I have no measured learning results. The evidence so far is what we saw in the room.",
    "The class session showed me two problems I should have caught sooner. Drag and drop felt fine to us and not to every student. And students who did not know the stages could not use a tool built to teach them.",
    "For Part 2, I would test drag and drop with students earlier, prototype the content for people who have never seen the stages, bring instructors into the design reviews, and write the spec to match how the tool is actually built.",
  ],
  reflectionImages: [
    { alt: "Development Process Navigator closing image", placeholder: "Add closing image or Part 2 preview" },
  ],
  reflectionImagesFirst: false,
  next: { title: "LaserCraft", href: "/case-studies/lasercraft" },
};