import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const EMasomo = () => {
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

          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-semibold leading-none tracking-tight">E-Masomo</h3>
              <span className="text-sm text-muted-foreground">2022</span>
            </div>
            <p className="text-xl text-muted-foreground mb-4">
              How might we address the issues concerning engagement of lecturers and instructors in 
              the virtual classroom environment in order to enhance the interactive nature of online 
              learning to mitigate the impact of the COVID-19 pandemic on students' educational experiences?
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">EdTech</Badge>
              <Badge variant="secondary">User Research</Badge>
              <Badge variant="secondary">Interactive Design</Badge>
            </div>
          </div>

          <div className="aspect-video rounded-2xl overflow-hidden bg-muted mb-12">
            <img
              src="https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&h=800&fit=crop"
              alt="E-Masomo"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2>Project Overview</h2>
              <p>
                Amidst the disruptions caused by the COVID-19 pandemic, traditional in-person learning 
                has given way to online education. While certain institutions smoothly embraced this 
                shift, others encountered obstacles during the adaptation process.
              </p>
              <p>
                In response to these challenges, my friends and I initiated a personal project to 
                design an innovative, interactive learning platform tailored to meet the diverse needs 
                of both graduate and undergraduate students. I acted as the project lead throughout 
                the entire process.
              </p>
            </section>

            <section className="mb-12">
              <h2>Problem Statement</h2>
              <p>
                The sudden shift to online learning exposed significant gaps in engagement and 
                interactivity. Students and instructors struggled with the limitations of existing 
                platforms, which were often not designed for the nuanced needs of academic instruction. 
                The lack of real-time interaction and collaborative features diminished the quality 
                of education and student engagement.
              </p>
            </section>

            <section className="mb-12">
              <h2>Research & Discovery</h2>
              <p>
                Our research phase involved extensive interviews with students and faculty members 
                to understand their pain points with existing online learning platforms. We conducted 
                surveys across multiple universities to gather quantitative data on user needs and 
                preferences.
              </p>
              <div className="aspect-video rounded-xl overflow-hidden bg-muted my-6">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=800&fit=crop"
                  alt="Research and collaboration"
                  className="w-full h-full object-cover"
                />
              </div>
            </section>

            <section className="mb-12">
              <h2>Design Solutions</h2>
              <ul>
                <li>Interactive virtual classroom with breakout room functionality</li>
                <li>Real-time collaboration tools for group work and discussions</li>
                <li>Integrated assessment and feedback systems</li>
                <li>Accessible design accommodating various learning styles</li>
                <li>Recording and playback features for asynchronous learning</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2>Key Learnings</h2>
              <p>
                Leading this project taught me valuable lessons about designing for crisis situations 
                and the importance of flexibility in educational technology. We learned that successful 
                online learning platforms must balance structure with spontaneity, replicating the 
                dynamic nature of physical classrooms while leveraging the unique advantages of digital 
                spaces.
              </p>
            </section>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default EMasomo;
