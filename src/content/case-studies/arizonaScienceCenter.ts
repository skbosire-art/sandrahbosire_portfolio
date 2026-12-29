import type { CaseStudyContent, CaseStudyImage } from "@/components/case-study/types";

const imageSlot = (caption: string, alt: string): CaseStudyImage => ({
  caption, alt, unframed: true, neutralPlaceholder: true, width: 1600, height: 900,
});

export const arizonaScienceCenterHomepage = imageSlot(
  "The redesigned homepage opens with the four things visitors look for.",
  "Redesigned Arizona Science Center homepage with a hero, a Buy Tickets button and four cards: events this week, hours and admission, getting here, help and contact",
);

const chart = imageSlot(
  "Five major issues, by number of participants affected.",
  "Bar chart of nine participants: no date picker 8, FAQs nested 7, no weekly view 6, no contact link in the header 6, misleading map link and buried parking 5",
);
const events = imageSlot(
  "A tile for each day replaces one long list.",
  "Events page showing seven day tiles from Thursday to Wednesday above a list of three events for Thursday, November 12",
);
const faq = imageSlot(
  "Questions grouped by topic, with contact details beside them.",
  "FAQ page with a search box, topic filters, grouped questions and a Contact us panel",
);
const parking = imageSlot(
  "Address, map and parking on one page.",
  "Parking and Directions page with the address, a street map, an entrance photo and a parking details card",
);

export const arizonaScienceCenter: CaseStudyContent = {
  title: "Arizona Science Center: easy to buy, hard to plan",
  year: "2026",
  tags: ["UX Research", "Usability Testing", "Information Architecture"],
  description: "How might we help a first-time visitor find out what's on, where to park and who to ask, as easily as they can buy a ticket?",
  hero: arizonaScienceCenterHomepage,
  role: "UX researcher on a team of three",
  tools: ["Google Forms and Apps Script", "Google Sheets", "Zoom", "Figma", "Claude"],
  facts: [
    { label: "Timeline", value: "Moderated tests October 20 to 25, 2026" },
    { label: "Status", value: "Class project (GIT 542 at ASU). Not commissioned by the Arizona Science Center. Prototype not yet tested with participants." },
  ],
  problem: "", goals: [], timeline: [], methods: [], research: [], decisions: [], deliverables: [], results: [], reflections: [],
  sections: [
    { title: "Role", blocks: [
      { type: "paragraph", text: "UX researcher on a team of three for GIT 542 at ASU. I moderated three of the nine test sessions, combined all nine into one dataset and led the analysis. I also designed the personas, scripted the survey form, and drew the wireframes and homepage the team took forward." },
      { type: "paragraph", text: "This was a class project. The Arizona Science Center did not commission it." },
    ] },
    { title: "Tools Used", blocks: [{ type: "list", items: [
      { text: "Google Forms and Apps Script" }, { text: "Google Sheets" }, { text: "Zoom" }, { text: "Figma" },
      { text: "Claude, for support with analysis and prototyping" },
    ] }] },
    { title: "Problem Statement and Goals", blocks: [
      { type: "paragraph", text: "Buying a ticket on azscience.org takes one bright blue button. Planning the visit around that ticket is another story. Five problems came up again and again:" },
      { type: "list", items: [
        { lead: "No way to pick a date.", text: "The Events page is one long list. 8 of 9 participants ran into this." },
        { lead: "FAQs are nested under Plan Your Visit.", text: "7 of 9 overlooked them or struggled to find them." },
        { lead: "What's on this week lives in three places.", text: "The Events page, the Experience menu and a side panel each hold part of it. 6 of 9 were affected." },
        { lead: "The header menu has no Contact Us link.", text: "The Support menu is for donations and membership. 6 of 9 were affected." },
        { lead: "The Map link opens a floor plan of the building.", text: "Parking sits far down a long page. 5 of 9 were affected." },
      ] },
      { type: "label", text: "Goals" },
      { type: "list", items: [
        { text: "Find out whether visitors can finish nine core tasks, from buying tickets to finding a phone number." },
        { text: "Learn where the menu labels and page layout break from what visitors expect." },
        { text: "Rank what to fix first, using evidence." },
      ] },
    ] },
    { title: "Process Overview", blocks: [{ type: "list", ordered: true, items: [
      { lead: "Inspect the site.", text: 'Each of us ran a heuristic evaluation and an accessibility audit. My audit logged 20 issues across five pages, checked against WCAG 2.1 AA with WAVE and AccessibilityChecker.org. My heuristic evaluation turned up a checkout form that accepts bad input, then answers with a raw "Tessitura System Exception" error.' },
      { lead: "Survey visitors.", text: "17 people responded. I wrote the script that built the form and recruited six of them." },
      { lead: "Build personas.", text: "I sorted all 17 responses into three visitor types: local student, STEM enthusiast and out-of-town visitor. Each persona detail traces back to a survey question." },
      { lead: "Test the live site.", text: "Nine participants, three scenarios, nine tasks each. I wrote the third scenario, on learning and getting help." },
      { lead: "Analyze and rank.", text: "I merged three researchers' notes into one sheet: 81 task attempts, 14 issues, 14 proposed fixes." },
      { lead: "Redesign.", text: "We turned the major issues into a clickable Figma prototype." },
    ] }] },
    { title: "Research & Methods", blocks: [
      { type: "list", items: [
        { lead: "Moderated think-aloud testing.", text: "Three sessions in person and six on Zoom, October 20 to 25, 2026. We used one script and one task list." },
        { lead: "Task measures.", text: "We recorded success, time, click path and an ease rating from 1 to 5." },
        { lead: "Questionnaires.", text: "Participants filled one in before the session and one after." },
        { lead: "Severity scoring.", text: "Each issue's score combined how many people hit it, how serious it was, and how much the task and page area mattered." },
      ] },
      { type: "paragraph", text: "Roughly nine out of ten task attempts ended in success. On its own, that number says the site is fine. The sessions said otherwise." },
      { type: "image", image: chart },
      { type: "paragraph", text: "All nine participants completed the ticket task, and they rated it 4.7 out of 5 afterward. Finding an event on October 30 got 3.1, the lowest of the nine tasks. Only six of nine found the answer to a simple question: can I leave and come back the same day?" },
      { type: "paragraph", text: "One participant, looking for parking, opened the Map link and downloaded a floor plan of the building. Another gave up on the FAQs:" },
      { type: "quote", text: '"I would actually just call them. Why does it have to be found on the website?"', author: "Participant 4" },
      { type: "paragraph", text: 'My accessibility audit found the same problem from the other side. The ticket icons in the weekly schedule go nowhere and have no accessible name. In testing, two of nine participants clicked one and nothing happened. The prototype adds a text "Buy tickets" button to the Plan Your Day card.' },
      { type: "paragraph", text: "The site worked for selling a ticket. It did not serve the person planning the day." },
    ] },
    { title: "Key Design Decisions", blocks: [{ type: "list", ordered: true, items: [
      { lead: "Let people start with a date.", text: "The Events page now opens on this week, with a tile for each day.", evidence: "Evidence: 8 of 9 struggled without a date selector, the highest severity score in the study.", image: events },
      { lead: "Put FAQs and Contact Us at the top of every page.", text: "Both also sit in the footer, and each page links to the other.", evidence: "Evidence: 7 of 9 had trouble with FAQs, 6 of 9 with contact.", image: faq },
      { lead: "Give parking its own page.", text: "Address, garage, height limit and transit sit together, with a button that opens a real map.", evidence: "Evidence: 5 of 9 hit the misleading Map link or the buried parking details.", image: parking },
      { lead: "Open the homepage with the visitor's question.", text: 'I led this one. "What do you need today?" sits right under the hero, with four routes: events, hours, getting here and help.', evidence: "Evidence: people kept hunting across menus for the same few basics." },
    ] }] },
    { title: "Deliverables", blocks: [{ type: "list", items: [
      { text: "A survey of 17 people and an interview guide" },
      { text: "Three personas with a sheet tracing them to survey responses" },
      { text: "A test script, consent form, task list and questionnaires" },
      { text: "An issue report with 14 ranked problems and fixes" },
      { text: "My heuristic evaluation and my accessibility audit of five pages, with 20 logged issues" },
      { text: "A one-page brief of usability issues, written for a stakeholder" },
      { text: "A Figma design system and prototype for desktop and mobile" },
      { text: "A 25-slide recommendations report" },
    ] }] },
    { title: "Results", blocks: [
      { type: "paragraph", text: "We finished with 14 ranked issues, five of them major, and a prototype that answers each major one." },
      { type: "paragraph", text: "We have not tested the prototype with participants yet. The next step is to run the same nine tasks on it and compare. Until then, these are proposed fixes, not proven ones." },
    ] },
    { title: "Reflections", blocks: [
      { type: "paragraph", text: "Every attempt we scored as a failure came from the three sessions I moderated. Maybe my participants had a harder time. Maybe I scored more strictly than my teammates did. We never agreed on what counted as a pass before we started, so I can't tell you which. Next time, we score one session together first." },
      { type: "paragraph", text: "I also ran my sessions alone. I was moderator, timekeeper and note-taker at once, and it shows: some of my times and ratings are blank. Two people per session would fix that." },
      { type: "paragraph", text: "Eight of our nine participants were students. The science center also serves families, teachers and members. They belong in the next round." },
      { type: "paragraph", text: "A finished task is not the same as an easy one. Now I look at the path before I look at the score." },
    ] },
  ],
};