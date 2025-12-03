import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Construction } from "lucide-react";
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
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Product Design</Badge>
              <Badge variant="secondary">Innovation</Badge>
              <Badge variant="secondary">Print</Badge>
              <Badge variant="secondary">Technical Documentation</Badge>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Construction className="w-16 h-16 text-muted-foreground mb-6" />
            <h2 className="text-2xl font-semibold mb-4">Under Construction</h2>
            <p className="text-muted-foreground max-w-md">
              This case study is currently being developed. Check back soon for the full project details.
            </p>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default LaserCraft;
