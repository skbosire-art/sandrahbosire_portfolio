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

      {/* Design Philosophy Section */}
      <section className="py-16 px-6 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 animate-in" style={{ animationDelay: "0.3s" }}>
            <p className="text-primary font-semibold mb-2 uppercase tracking-wider text-sm">My Approach</p>
            <h2 className="text-4xl font-bold">Design Philosophy</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {
                icon: "🏃",
                title: "Warm-Up",
                description: "Understanding context, defining the challenge, and stretching perspective to uncover the core problem before diving into solutions."
              },
              {
                icon: "💪",
                title: "The Workout",
                description: "Where intention meets effort—research, ideation, and testing with focus and discipline, refining with each iteration."
              },
              {
                icon: "🔧",
                title: "Accessory Work",
                description: "Reflective work that strengthens the foundation—documenting findings, revisiting assumptions, and refining systems."
              },
              {
                icon: "🧘",
                title: "Cooldown",
                description: "Evaluation and feedback, pausing to assess outcomes and recovering insights for the next cycle of growth."
              }
            ].map((phase, index) => (
              <div 
                key={index} 
                className="bg-background rounded-2xl p-6 hover:scale-105 transition-transform duration-300 animate-in"
                style={{ animationDelay: `${0.4 + index * 0.1}s` }}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-2xl">
                  {phase.icon}
                </div>
                <h3 className="font-bold text-lg mb-3">{phase.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>

          <div className="prose prose-lg max-w-none text-muted-foreground space-y-6 leading-relaxed animate-in" style={{ animationDelay: "0.8s" }}>
            <p>
              I approach research and design the same way I approach my workouts: with curiosity, structure, and 
              adaptability. Every project is a training cycle, a macrocycle built from smaller mesocycles and 
              microcycles, each contributing to a larger goal. Before diving into the heavy lifts of research and 
              prototyping, I begin with a warm-up, understanding the context, defining the challenge, and stretching 
              my perspective to uncover the "how might we" question at the heart of the problem. Just like in fitness, 
              skipping the warm-up can lead to injury; in design, it risks building on assumptions, overlooking 
              critical insights, and developing blind spots that limit both creativity and impact.
            </p>
            <p>
              The workout itself is where intention meets effort. Every phase, whether it's research, ideation, or 
              testing, demands focus and discipline. I treat each iteration of the design process as an opportunity 
              to refine form and build strength, gathering data, synthesizing insights, prototyping, and iterating. 
              However, I've learned that progress isn't solely about intensity; it's about consistency, balance, and 
              awareness. Just as every movement in the gym contributes to total performance, every small design 
              decision shapes the overall user experience.
            </p>
            <p>
              Then come the accessory work and cooldown, the often-overlooked yet essential stages that sustain growth. 
              In training, accessory work strengthens the smaller muscles that support the bigger lifts; in design, it 
              represents the reflective work, documenting findings, revisiting assumptions, and refining systems that 
              support innovation. The cooldown mirrors evaluation and feedback: pausing to breathe, assessing outcomes, 
              and recovering insights for the next cycle. These moments of reflection ensure that the process remains 
              human-centered, adaptive, and sustainable.
            </p>
            <p>
              Through this rhythm of warm-up, workout, accessory work, and cooldown, I've learned that design, like 
              fitness, is a continuous practice of growth. Each project builds endurance, empathy, and clarity of 
              thought. Whether I'm developing UX strategies, conducting research, or designing for impact, I approach 
              every challenge with the mindset of an athlete: disciplined in process, flexible in execution, and always 
              striving for progress over perfection.
            </p>
          </div>
        </div>
      </section>

      {/* Section Separator */}
      <div className="section-separator"></div>

      {/* Skills Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12 animate-in" style={{ animationDelay: "0.2s" }}>
            <p className="text-primary font-semibold mb-2 uppercase tracking-wider text-sm">Skills</p>
            <h2 className="text-4xl font-bold mb-4">Tools & Expertise</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              I've developed a versatile skill set that allows me to tackle projects end-to-end, 
              from initial research through final design delivery.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 justify-center animate-in" style={{ animationDelay: "0.3s" }}>
            {[
              "Figma",
              "Miro",
              "Illustrator",
              "Photoshop",
              "Lightroom",
              "InDesign",
              "Jira",
              "Notion"
            ].map((skill, index) => (
              <span
                key={index}
                className="px-6 py-3 bg-muted rounded-full text-foreground font-medium hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Section Separator */}
      <div className="section-separator"></div>

      {/* Personal Section */}
      <section className="py-12 px-6">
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
