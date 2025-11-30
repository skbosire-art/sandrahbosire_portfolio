import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const LaserCraft = () => {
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
              <h3 className="text-2xl font-semibold leading-none tracking-tight">LaserCraft from flat to form</h3>
              <span className="text-sm text-muted-foreground">2025</span>
            </div>
            <p className="text-xl text-muted-foreground mb-4">
              Transforming 2D designs into 3D reality through laser cutting technology, bridging digital 
              design with physical fabrication.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Product Design</Badge>
              <Badge variant="secondary">Innovation</Badge>
              <Badge variant="secondary">Print</Badge>
              <Badge variant="secondary">Technical Documentation</Badge>
            </div>
          </div>

          <div className="aspect-video rounded-2xl overflow-hidden bg-muted mb-12">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=800&fit=crop"
              alt="LaserCraft from flat to form"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2>Project Overview</h2>
              <p>
                [Project description placeholder - This project explores the intersection of digital design 
                and physical fabrication through laser cutting technology, demonstrating how 2D patterns can 
                be transformed into intricate 3D forms.]
              </p>
            </section>

            <section className="mb-12">
              <h2>Technical Manual</h2>
              <p>
                [Content placeholder - Using InDesign, I created a comprehensive manual that guides users 
                through the process of designing for laser cutting, from initial concept to final fabrication. 
                The manual covers material selection, file preparation, and assembly techniques.]
              </p>
              <div className="grid md:grid-cols-2 gap-6 my-6">
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted">
                  <img
                    src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=600&fit=crop"
                    alt="Manual page placeholder 1"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted">
                  <img
                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop"
                    alt="Manual page placeholder 2"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2>Design Process</h2>
              <p>
                [Content placeholder - The project involved extensive prototyping and iteration to develop 
                designs that are both aesthetically pleasing and structurally sound when assembled. Each 
                design was tested for functionality and ease of assembly.]
              </p>
            </section>

            <section className="mb-12">
              <h2>Key Outcomes</h2>
              <ul>
                <li>[Placeholder] Comprehensive manual for laser cutting design and fabrication</li>
                <li>[Placeholder] Exploration of material properties and cutting techniques</li>
                <li>[Placeholder] Development of assembly-friendly design principles</li>
                <li>[Placeholder] Documentation of troubleshooting and optimization strategies</li>
              </ul>
            </section>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default LaserCraft;
