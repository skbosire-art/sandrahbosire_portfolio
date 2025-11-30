import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import coverImage from "@/assets/design-decades-cover.jpg";
import spreadImage from "@/assets/design-decades-spread.jpg";

const DesignThroughDecades = () => {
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
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="secondary">UX Research</Badge>
              <Badge variant="secondary">UI Design</Badge>
              <Badge variant="secondary">Print</Badge>
              <Badge variant="secondary">Editorial Design</Badge>
            </div>
            <h1 className="mb-4">Design through the decades</h1>
            <p className="text-xl text-muted-foreground">
              Exploring the evolution of design principles and methodologies across different eras, 
              creating a comprehensive visual journey through design history.
            </p>
            <p className="text-sm text-muted-foreground mt-2">2025</p>
          </div>

          <div className="aspect-video rounded-2xl overflow-hidden bg-muted mb-12">
            <img
              src={coverImage}
              alt="Design through the decades magazine cover"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2>Project Overview</h2>
              <p>
                [Project description placeholder - This magazine explores the rich history of design from the early 
                1900s through to modern day, examining how cultural, technological, and social movements have shaped 
                design thinking and practice across the decades.]
              </p>
            </section>

            <section className="mb-12">
              <h2>Magazine Design</h2>
              <p>
                [Content placeholder - Using InDesign, I created a comprehensive magazine that chronicles the 
                evolution of design through carefully curated visual essays, interviews with design historians, 
                and analysis of iconic works from each era.]
              </p>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted my-6">
                <img
                  src={spreadImage}
                  alt="Magazine spread showing key works and design principles"
                  className="w-full h-full object-cover"
                />
              </div>
            </section>

            <section className="mb-12">
              <h2>Editorial Approach</h2>
              <p>
                [Content placeholder - The magazine features a carefully crafted visual narrative that guides 
                readers through each decade, highlighting key design movements, influential designers, and the 
                broader cultural context that influenced design decisions.]
              </p>
            </section>

            <section className="mb-12">
              <h2>Key Learnings</h2>
              <ul>
                <li>[Placeholder] Understanding the historical context of design movements</li>
                <li>[Placeholder] Creating cohesive editorial layouts using InDesign</li>
                <li>[Placeholder] Balancing visual storytelling with informative content</li>
                <li>[Placeholder] Typography and grid systems across different design eras</li>
              </ul>
            </section>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default DesignThroughDecades;
