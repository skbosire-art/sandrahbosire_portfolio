import { useRef } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SectionNav, { sectionId } from "@/components/case-study/SectionNav";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Monitor, Users, Eye, LayoutGrid, UserCircle, ClipboardList } from "lucide-react";
import { Link } from "react-router-dom";

const EMasomo = () => {
  const articleRef = useRef<HTMLElement>(null);
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
      <article ref={articleRef} className="section-space relative px-5 sm:px-6">
        <SectionNav articleRef={articleRef} title="E-Masomo" />
        <div className="container mx-auto max-w-4xl max-xl:[&_:is(a,button,video)]:scroll-mt-[var(--section-nav-h)]">
          <Button asChild variant="ghost" className="mb-8">
            <Link to="/case-studies">
              Back to Case Studies
            </Link>
          </Button>

          {/* Header */}
          <header className="mb-16">
            <div data-case-study-intro>
            <div className="mb-5 flex flex-wrap items-baseline gap-4">
              <h1 id="case-study-title" data-section-nav tabIndex={-1} className="section-anchor">E-<em className="headline-accent">Masomo</em></h1>
              <span className="type-label text-muted-foreground">2022</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-8">
              <Badge variant="outline" className="border-0 pl-0 text-muted-foreground">EdTech</Badge>
              <Badge variant="outline" className="border-0 pl-0 text-muted-foreground">User Research</Badge>
              <Badge variant="outline" className="border-0 pl-0 text-muted-foreground">Interactive Design</Badge>
            </div>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              How might we address the issues concerning engagement of lecturers and instructors in the virtual classroom environment in order to enhance the interactive nature of online learning to mitigate the impact of the COVID-19 pandemic on students' educational experiences?
            </p>
          </header>

          {/* Hero Image */}
          <div className="mb-16 overflow-hidden rounded-card">
            <img 
              src="https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&h=600&fit=crop" 
              alt="E-Masomo Online Learning Platform" 
              className="w-full h-auto" 
            />
          </div>

          {/* Project Overview */}
          <section id={sectionId("Project Description")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Project Description</h2>
            <p className="text-muted-foreground leading-relaxed">
              Amidst the disruptions caused by the COVID-19 pandemic, traditional in-person learning has given way to online education. While certain institutions smoothly embraced this shift, others encountered obstacles during the adaptation process. In response to these challenges, my friends and I initiated a personal project to design an innovative, interactive learning platform tailored to meet the diverse needs of both graduate and undergraduate students. I acted as the project lead throughout the entire process.
            </p>
          </section>

          {/* Tools Used */}
          <section id={sectionId("Tools Used")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Tools Used</h2>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-start gap-3">
                <svg width="24" height="24" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
                  <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
                  <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
                  <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
                  <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
                </svg>
                <span className="font-medium">Figma</span>
              </div>
              <div className="flex items-start gap-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#F96B13" />
                  <path d="M2 17L12 22L22 17" stroke="#282C33" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 12L12 17L22 12" stroke="#282C33" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-medium">Lucidchart</span>
              </div>
              <div className="flex items-start gap-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="24" height="24" rx="4" fill="#FFD02F" />
                  <path d="M5 8.5C5 7.11929 6.11929 6 7.5 6C8.88071 6 10 7.11929 10 8.5C10 9.88071 8.88071 11 7.5 11C6.11929 11 5 9.88071 5 8.5Z" fill="#050038" />
                  <path d="M14 8.5C14 7.11929 15.1193 6 16.5 6C17.8807 6 19 7.11929 19 8.5C19 9.88071 17.8807 11 16.5 11C15.1193 11 14 9.88071 14 8.5Z" fill="#050038" />
                  <path d="M9.5 15.5C9.5 14.1193 10.6193 13 12 13C13.3807 13 14.5 14.1193 14.5 15.5C14.5 16.8807 13.3807 18 12 18C10.6193 18 9.5 16.8807 9.5 15.5Z" fill="#050038" />
                </svg>
                <span className="font-medium">Miro</span>
              </div>
            </div>
          </section>

          {/* Problem Statement */}
          <section id={sectionId("Problem Statement")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Problem Statement</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The shift from traditional face-to-face learning to online education due to the COVID-19 pandemic has presented challenges for students and institutions alike. While some seamlessly transitioned to virtual platforms, others faced difficulties, leading to a widespread declaration of academic years being conducted purely online. As students strive to adapt, they grapple with creating conducive learning environments amidst household responsibilities, time-zone disparities, and the need for self-motivation. Moreover, the increase of students refraining from turning on their cameras during online classes to conserve bandwidth has resulted in reduced interactive learning. Consequently, there is a pressing need to address how to enhance interactivity in virtual classrooms that mirrors the physical experience as well as assess the engagement of lecturers and instructors in this online learning landscape.
            </p>
          </section>

          {/* Objectives */}
          <section id={sectionId("Objectives")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Objectives</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="study-marker mx-auto mb-4 size-12">
                  <span>1</span>
                </div>
                <h3 className="font-semibold mb-2 text-xl">Interactive System</h3>
                <p className="text-sm text-muted-foreground">Design an interactive system for the learner</p>
              </div>
              <div className="text-center">
                <div className="study-marker mx-auto mb-4 size-12">
                  <span>2</span>
                </div>
                <h3 className="font-semibold mb-2 text-xl">Assessment Method</h3>
                <p className="text-sm text-muted-foreground">Design an assessment method for the classes</p>
              </div>
              <div className="text-center">
                <div className="study-marker mx-auto mb-4 size-12">
                  <span>3</span>
                </div>
                <h3 className="font-semibold mb-2 text-xl">Classroom Management</h3>
                <p className="text-sm text-muted-foreground">Design a classroom management system</p>
              </div>
            </div>
          </section>

          {/* Research Methods */}
          <section id={sectionId("Research Methods")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Research Methods</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="study-marker size-12">
                  <Monitor className="size-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl">Desktop Research</h3>
                  <p className="text-sm text-muted-foreground">Online learning landscape analysis</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-12">
                  <Users className="size-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl">Interviews</h3>
                  <p className="text-sm text-muted-foreground">Direct user engagement</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-12">
                  <Eye className="size-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl">Observation</h3>
                  <p className="text-sm text-muted-foreground">User behavior study</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-12">
                  <LayoutGrid className="size-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl">Affinity Mapping</h3>
                  <p className="text-sm text-muted-foreground">Data synthesis & patterns</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-12">
                  <UserCircle className="size-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl">Persona</h3>
                  <p className="text-sm text-muted-foreground">User archetype creation</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-12">
                  <ClipboardList className="size-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl">Surveys</h3>
                  <p className="text-sm text-muted-foreground">Quantitative data collection</p>
                </div>
              </div>
            </div>
          </section>

          {/* Findings from Research */}
          <section id={sectionId("Findings from Research")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Findings from Research</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="study-marker size-8">1</div>
                <div>
                  <h4 className="font-semibold">Synchronous and Asynchronous Learning</h4>
                  <p className="text-sm text-muted-foreground">The eLearning platform should enable the uploading of pre-recorded class sessions to accommodate asynchronous learning.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-8">2</div>
                <div>
                  <h4 className="font-semibold">System Issue Reporting</h4>
                  <p className="text-sm text-muted-foreground">The e-Learning platform should include a "report a problem" button or section for users to report any issues encountered.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-8">3</div>
                <div>
                  <h4 className="font-semibold">Technical Assistance & Tutorials</h4>
                  <p className="text-sm text-muted-foreground">The platform should offer video tutorials or an FAQ section to help both learners and instructors navigate the platform and handle technological challenges.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-8">4</div>
                <div>
                  <h4 className="font-semibold">Enhancing Interactivity</h4>
                  <p className="text-sm text-muted-foreground">The system should incorporate interactive elements like ice-breakers and small games to add engagement and foster knowledge retention.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-8">5</div>
                <div>
                  <h4 className="font-semibold">Media Library</h4>
                  <p className="text-sm text-muted-foreground">The e-Learning platform should feature a media library to host demonstrations and additional educational content.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-8">6</div>
                <div>
                  <h4 className="font-semibold">Virtual Whiteboard</h4>
                  <p className="text-sm text-muted-foreground">Units requiring elaborate demonstrations, such as Math, should have access to a virtual whiteboard within the platform.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Solution */}
          <section id={sectionId("Proposed Solution")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Proposed Solution</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              The proposed solution was to design an online learning platform named E-Masomo that would cater to the specific needs of undergraduate and graduate students. Recognizing that both groups have similar yet distinct requirements, the platform would offer separate logins for each category. Furthermore, the design of E-Masomo would incorporate the features that were recommended based on user research.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              This approach ensures that the platform effectively addresses the specific demands of both undergraduate and graduate students, providing them with a personalized, interactive and optimal learning experience.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Figma was the tool of choice for creating the wireframes in our project. The design was specifically tailored for desktop and laptop users. To enhance usability, we kept the wireframes in various shades of grey. This decision was based on valuable feedback from usability testing, where users strongly recommended that the colors of different classes should vary within a specific color scheme. For instance, if an undergraduate student is enrolled in a cognitive science class, the pages associated with that class would be displayed in different shades of blue.
            </p>
          </section>

          {/* Learnings */}
          <section id={sectionId("Learnings")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Learnings</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Online learning has provided a great deal of flexibility for learners and instructors. However, many of us have been missing out on the interactions and engagement that a physical classroom offers. Despite efforts like turning on cameras and engaging in games, it simply isn't the same as being able to experience someone's gestures and expressions in person. With the advent of COVID, online learning has undergone a lot of adaptation, and there are still many nuances to be explored in order to improve virtual interaction.
            </p>
          </section>

          {/* Navigation */}
          <div className="border-t pt-8 flex flex-wrap gap-4 sm:gap-0 justify-between items-center">
            <Button asChild variant="outline">
              <Link to="/case-studies/de-jure">
                Previous: De Jure
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/case-studies/water-pumping">
                Next: Water Pumping
              </Link>
            </Button>
          </div>
        </div>
      </article>
      </main>

      <Footer />
    </div>
  );
};

export default EMasomo;
