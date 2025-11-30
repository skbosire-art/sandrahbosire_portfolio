import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const WaterPumping = () => {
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
              <h3 className="text-2xl font-semibold leading-none tracking-tight">Automated Water Pumping System</h3>
              <span className="text-sm text-muted-foreground">2022</span>
            </div>
            <p className="text-xl text-muted-foreground mb-4">
              How might we use IoT to automate home water pumping system in order to conserve 
              water and electricity?
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">IoT</Badge>
              <Badge variant="secondary">System Design</Badge>
              <Badge variant="secondary">Sustainability</Badge>
            </div>
          </div>

          <div className="aspect-video rounded-2xl overflow-hidden bg-muted mb-12">
            <img
              src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=800&fit=crop"
              alt="Automated Water Pumping System"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2>Project Overview</h2>
              <p>
                [Project description placeholder - This IoT-based system automates water pumping 
                in residential settings, optimizing water usage and reducing electricity consumption 
                through intelligent monitoring and control mechanisms.]
              </p>
            </section>

            <section className="mb-12">
              <h2>Problem Statement</h2>
              <p>
                [Content placeholder - Many households waste significant amounts of water and 
                electricity due to manual water pumping systems that often run unnecessarily or 
                overflow storage tanks. This project addresses these inefficiencies through 
                automation and smart monitoring.]
              </p>
            </section>

            <section className="mb-12">
              <h2>Solution Approach</h2>
              <p>
                [Content placeholder - Using sensors and Arduino-based controls, the system 
                monitors water levels in storage tanks and automatically manages pump operations 
                to prevent overflow while ensuring adequate water supply.]
              </p>
              <div className="grid md:grid-cols-2 gap-6 my-6">
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted">
                  <img
                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop"
                    alt="System diagram placeholder"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted">
                  <img
                    src="https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=800&h=600&fit=crop"
                    alt="Hardware setup placeholder"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2>Key Features</h2>
              <ul>
                <li>[Placeholder] Automatic water level sensing and pump control</li>
                <li>[Placeholder] Real-time monitoring through mobile interface</li>
                <li>[Placeholder] Energy consumption tracking and optimization</li>
                <li>[Placeholder] Alert system for maintenance needs</li>
                <li>[Placeholder] User-configurable pump schedules</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2>Impact & Learnings</h2>
              <p>
                [Content placeholder - The system demonstrates how IoT technology can contribute 
                to sustainable resource management at the household level, reducing both water 
                waste and electricity costs while improving user convenience.]
              </p>
            </section>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default WaterPumping;
