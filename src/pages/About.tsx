import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Image Section */}
      <section className="pt-32 pb-12 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="aspect-[21/9] rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 animate-in">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&h=600&fit=crop"
              alt="Sandrah Bosire"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* About Content Section */}
      <section className="py-12 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="animate-in" style={{ animationDelay: "0.1s" }}>
            <h1 className="mb-8">About Me</h1>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6 leading-relaxed">
              <p>
                Sandrah Bosire is a designer and researcher passionate about the intersection of research, 
                technology, and creativity. With a background in Computer Science and currently pursuing a 
                Master of Science in User Experience, she is driven by curiosity about how people interact 
                with technology and how design can enable more inclusive outcomes.
              </p>
              <p>
                At EdPlus at Arizona State University, Sandrah supports the development and launch of online 
                programs through data analysis, research synthesis, and strategy. She previously worked with 
                Rohde & Schwarz Asia, where she helped streamline the design process for a network analytics 
                web application by aligning technical teams around user needs.
              </p>
              <p>
                Her experience also includes research with the World Bank's DE JURE initiative, where she 
                explored the role of artificial intelligence in judicial systems, and fieldwork with Digital 
                Matatus, a collaboration between the University of Nairobi and MIT focused on accessible 
                public transport systems in Kenya.
              </p>
              <p>
                Across these roles, Sandrah has consistently used design thinking to translate complex 
                problems into actionable, user-focused solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Separator */}
      <div className="section-separator"></div>

      {/* Image Gallery Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="animate-in" style={{ animationDelay: "0.2s" }}>
            <h2 className="mb-8 text-center">Gallery</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=600&fit=crop"
                  alt="Gallery image 1"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-secondary/20 to-primary/20">
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=600&fit=crop"
                  alt="Gallery image 2"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-accent/20 to-secondary/20">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=600&fit=crop"
                  alt="Gallery image 3"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop"
                  alt="Gallery image 4"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-secondary/20 to-accent/20">
                <img
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=600&fit=crop"
                  alt="Gallery image 5"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-accent/20 to-primary/20">
                <img
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=600&fit=crop"
                  alt="Gallery image 6"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Section */}
      <section className="py-12 px-6 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="animate-in" style={{ animationDelay: "0.3s" }}>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6 leading-relaxed">
              <p>
                Beyond her professional work, Sandrah is a fitness enthusiast who brings the same discipline 
                and adaptability from her workouts into her design process. She views every project as a 
                training cycle—starting with preparation and research, moving through the intensity of design 
                and iteration, and ending with reflection and refinement. This rhythm helps her maintain a 
                thoughtful, balanced approach to creativity and problem-solving.
              </p>
              <p>
                Outside of work, Sandrah loves to travel and explore new cultures. She is an avid cook who 
                enjoys experimenting with dishes, though she admits baking is less forgiving and not her 
                preferred outlet. Her curiosity about people and places informs her practice and motivates 
                her to create design that supports real-world needs and meaningful impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
