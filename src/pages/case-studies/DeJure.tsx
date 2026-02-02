import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Monitor, Users } from "lucide-react";
import { Link } from "react-router-dom";

const DeJure = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <article className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <Button asChild variant="ghost" className="mb-8">
            <Link to="/case-studies">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Case Studies
            </Link>
          </Button>

          {/* Header */}
          <header className="mb-16">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-4xl md:text-5xl font-bold">De Jure Website</h1>
              <span className="text-muted-foreground">2023</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-8">
              <Badge variant="secondary">Web Design</Badge>
              <Badge variant="secondary">Information Architecture</Badge>
              <Badge variant="secondary">Stakeholder Research</Badge>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              How might we develop a dedicated website for De Jure that establishes an independent online presence from the World Bank's main page to effectively communicate the organization's mission and achievements?
            </p>
          </header>

          {/* Hero Image */}
          <div className="mb-16 rounded-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&h=600&fit=crop"
              alt="De Jure Website Project"
              className="w-full h-auto"
            />
          </div>

          {/* Project Overview */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6">Project Overview</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              During my internship at the World Bank, I was given the responsibility of designing and creating prototypes for the De Jure department's independent website. The goal was to develop a separate website that would enable easy accessibility and discovery of the department's information online.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              This involved designing unique website layouts, considering user experience, and implementing interactive prototypes to showcase the functionality and features of the website. By collaborating with the De Jure department, I ensured that their specific requirements and branding were incorporated into the design.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Overall, my internship at the World Bank provided me with an invaluable opportunity to contribute to the development of an independent website that enhanced the department's online presence and accessibility.
            </p>
          </section>

          {/* Tools Used */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6">Tools Used</h2>
            <div className="flex flex-wrap gap-3">
              <Badge variant="outline" className="text-base px-4 py-2">Figma</Badge>
              <Badge variant="outline" className="text-base px-4 py-2">Miro</Badge>
              <Badge variant="outline" className="text-base px-4 py-2">Lucidchart</Badge>
            </div>
          </section>

          {/* Problem Statement */}
          <section className="mb-16 bg-muted/50 p-8 rounded-lg">
            <h2 className="text-2xl font-semibold mb-6">Problem Statement</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The existing De Jure content on the World Bank and DIME pages were not easily accessible and majority of the content was generic, outdated and unhelpful.
            </p>
          </section>

          {/* Objectives */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6">Objectives</h2>
            <p className="text-muted-foreground mb-8">
              To build a centralized presence for people with a targeted interest in justice reform to directly access the most relevant material. Create a web presence that will amplify De Jure's web presence in the following 3 ways:
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">1</span>
                </div>
                <h3 className="font-semibold mb-2">Make Other Players More Effective</h3>
                <p className="text-sm text-muted-foreground">Enable stakeholders to leverage De Jure's resources and expertise</p>
              </div>
              <div className="bg-card border rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">2</span>
                </div>
                <h3 className="font-semibold mb-2">Spark Unexpected Connections</h3>
                <p className="text-sm text-muted-foreground">Foster meaningful collaborations across the justice reform ecosystem</p>
              </div>
              <div className="bg-card border rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">3</span>
                </div>
                <h3 className="font-semibold mb-2">Build De Jure Ethos</h3>
                <p className="text-sm text-muted-foreground">Establish credibility and trust in the justice reform space</p>
              </div>
            </div>
          </section>

          {/* Research Methods */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6">Research Methods</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center gap-4 p-6 bg-card border rounded-lg">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Monitor className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Desktop Research</h3>
                  <p className="text-sm text-muted-foreground">Analysis of existing content and competitor sites</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-6 bg-card border rounded-lg">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Stakeholder Interviews</h3>
                  <p className="text-sm text-muted-foreground">Direct engagement with department leadership and staff</p>
                </div>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              In the research conducted, I had the opportunity to engage with key stakeholders, including the department head of De Jure, my manager, and other staff members from the department. This allowed me to gain a clear understanding of their expectations and requirements for the website. Additionally, I conducted a thorough review of the department's representation on the main World Bank page. This followed with departmental presentations in order to align the goals and needs of the website.
            </p>
          </section>

          {/* Solution */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6">Solution</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              The proposed solution for De Jure is to create a dedicated web page. This page would consist of 5-6 content areas, each contributing to the achievement of key objectives:
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">1</div>
                <div>
                  <h4 className="font-semibold">Research Hub</h4>
                  <p className="text-sm text-muted-foreground">Showcase all justice reform projects undertaken by De Jure</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">2</div>
                <div>
                  <h4 className="font-semibold">Data Section</h4>
                  <p className="text-sm text-muted-foreground">Display the data used, providing transparency and credibility</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">3</div>
                <div>
                  <h4 className="font-semibold">Articles & Blog</h4>
                  <p className="text-sm text-muted-foreground">Keep users updated on current news related to justice issues worldwide</p>
                </div>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed mt-8">
              This solution aims to facilitate access to the information and resources provided by De Jure, creating a centralized hub for justice reform stakeholders.
            </p>
          </section>

          {/* Navigation */}
          <div className="border-t pt-8 flex justify-between items-center">
            <Button asChild variant="outline">
              <Link to="/case-studies/shambatech">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Previous: ShambaTech
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/case-studies/e-masomo">
                Next: E-Masomo
                <ArrowLeft className="ml-2 w-4 h-4 rotate-180" />
              </Link>
            </Button>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default DeJure;
