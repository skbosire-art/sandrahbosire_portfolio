import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Image and About Content Section */}
      <section className="pt-32 pb-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {/* About Content */}
            <div
              className="animate-in"
              style={{
                animationDelay: "0.1s",
              }}
            >
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-6 leading-relaxed">
                <p>
                  Sandrah Bosire is a designer and researcher passionate about the intersection of research, technology,
                  and creativity. With a background in Computer Science and currently pursuing a Master of Science in
                  User Experience, she is driven by curiosity about how people interact with technology and how design
                  can enable more inclusive outcomes.
                </p>
                <p>
                  At EdPlus at Arizona State University, Sandrah supports the development and launch of online programs
                  through market research, data analysis, research synthesis, and strategy. She previously worked with
                  Rohde & Schwarz Asia, where she worked with cross-functional teams and helped streamline the design
                  process for a network analytics web application.
                </p>
                <p>
                  Her experience also includes research with the World Bank's DE JURE initiative, where she explored the
                  role of artificial intelligence in judicial systems, and fieldwork with Digital Matatus, a
                  collaboration between the University of Nairobi and MIT focused on accessible public transport systems
                  in Kenya.
                </p>
                <p>
                  Across these roles, Sandrah has consistently used design thinking to translate complex problems into
                  actionable, user-focused solutions.
                </p>
              </div>

              <Button asChild className="mt-8 w-full sm:w-auto" size="lg">
                <a href="/Kwamboka_Bosire_Resume.pdf" download className="inline-flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </div>

            {/* Hero Image */}
            <div className="animate-in h-full">
              <div className="h-full rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 sticky top-32">
                <img
                  alt="Sandrah Bosire standing next to a canal in Amsterdam"
                  src="/lovable-uploads/931c6541-17af-4277-8bfc-c2099d7be184.jpg"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Separator */}
      <div className="section-separator"></div>

      {/* Personal Section */}
      <section className="py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div
            className="animate-in"
            style={{
              animationDelay: "0.3s",
            }}
          >
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6 leading-relaxed">
              <p>
                Beyond her professional work, Sandrah is a fitness enthusiast who brings the same discipline and
                adaptability from her workouts into her design process. She views every project as a training
                cycle—starting with preparation and research, moving through the intensity of design and iteration, and
                ending with reflection and refinement. This rhythm helps her maintain a thoughtful, balanced approach to
                creativity and problem-solving.
              </p>
              <p>
                Outside of work, Sandrah loves to travel and explore new cultures. She is an avid cook who enjoys
                experimenting with dishes, though she admits baking is less forgiving and not her preferred outlet. Her
                curiosity about people and places informs her practice and motivates her to create design that supports
                real-world needs and meaningful impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div
            className="animate-in"
            style={{
              animationDelay: "0.2s",
            }}
          >
            <div className="grid md:grid-cols-3 gap-6">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                <img
                  alt="Sandrah Bosire at Zambezi river for a sunset cruise"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  src="/lovable-uploads/5ad9745d-9a14-4aef-9ea1-bb919ab4374f.jpg"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-secondary/20 to-primary/20">
                <img
                  alt="Sandrah Bosire doing her boxing workout"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  src="/lovable-uploads/8bacd5d9-66ee-44a7-886d-606c323a841d.jpg"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-accent/20 to-secondary/20">
                <img
                  alt="Sandrah Bosire at ASU campus aiding with usability testing for the Dreamscape experience for Geography major students"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  src="/lovable-uploads/3497523f-db83-4551-ab79-595cb91f3fd4.jpg"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
                <img
                  alt="Sandrah Bosire at River Nile about to bungee jump"
                  className="w-full h-full hover:scale-110 transition-transform duration-500 object-cover"
                  src="/lovable-uploads/1bb01d29-3169-4d5b-a471-a7f180ca4a84.jpg"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-secondary/20 to-accent/20">
                <img
                  alt="Sandrah Bosire with her colleagues at her previous work place in Rohde&Schwarz"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  src="/lovable-uploads/81775a1a-785b-4b52-a9a1-4ff3e005e355.jpg"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-accent/20 to-primary/20">
                <img
                  alt="Sandrah Bosire judging at the annual CrossFit competition in Rwanda"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  src="/lovable-uploads/b26ea8e1-615e-4b91-9b2a-c26acdfb0c95.png"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Separator */}
      <div className="section-separator"></div>

      {/* Design Philosophy Section */}
      <section className="py-16 px-6 bg-destructive-foreground">
        <div className="container mx-auto max-w-6xl">
          <div
            className="text-center mb-12 animate-in"
            style={{
              animationDelay: "0.3s",
            }}
          >
            <h2 className="text-4xl font-bold">My Approach</h2>
          </div>

          <Accordion
            type="single"
            collapsible
            className="w-full space-y-4 animate-in"
            style={{
              animationDelay: "0.4s",
            }}
          >
            <AccordionItem value="warmup" className="border-none bg-sidebar rounded-2xl px-6">
              <AccordionTrigger className="hover:no-underline py-6">
                <div className="flex items-center gap-4">
                  <h3 className="font-bold text-lg">Warm-Up</h3>
                  <p className="mb-4">
                    Understanding context, defining the challenge, and stretching perspective to uncover the core
                    problem before diving into solutions.
                  </p>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                <p>
                  Before diving into the heavy lifts of research and prototyping, I begin with a warm-up, understanding
                  the context, defining the challenge, and stretching my perspective to uncover the "how might we"
                  question at the heart of the problem. Just like in fitness, skipping the warm-up can lead to injury;
                  in research and design, it risks building on assumptions, overlooking critical insights, and
                  developing blind spots that limit both creativity and impact.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="workout" className="border-none bg-sidebar rounded-2xl px-6">
              <AccordionTrigger className="hover:no-underline py-6">
                <div className="flex items-center gap-4">
                  <h3 className="font-bold text-lg">The Workout</h3>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                <p className="mb-4">
                  Where intention meets effort—research, ideation, and testing with focus and discipline, refining with
                  each iteration.
                </p>
                <p>
                  The workout itself is where intention meets effort. Every phase, whether it's research, ideation, or
                  testing, demands focus and discipline. I treat each iteration of the design process as an opportunity
                  to refine form and build strength, gathering data, synthesizing insights, prototyping, and iterating.
                  However, I've learned that progress isn't solely about intensity; it's about consistency, balance, and
                  awareness. Just as every movement in the gym contributes to total performance, every small design
                  decision shapes the overall user experience.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="accessory" className="border-none bg-sidebar rounded-2xl px-6">
              <AccordionTrigger className="hover:no-underline py-6">
                <div className="flex items-center gap-4">
                  <h3 className="font-bold text-lg">Accessory Work</h3>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                <p className="mb-4">
                  Reflective work that strengthens the foundation—documenting findings, revisiting assumptions, and
                  refining systems.
                </p>
                <p>
                  In training, accessory work strengthens the smaller muscles that support the bigger lifts; in design,
                  it represents the reflective work, documenting findings, revisiting assumptions, and refining systems
                  that support innovation. These moments of reflection ensure that the process remains human-centered,
                  adaptive, and sustainable.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="cooldown" className="border-none bg-sidebar rounded-2xl px-6">
              <AccordionTrigger className="hover:no-underline py-6">
                <div className="flex items-center gap-4">
                  <h3 className="font-bold text-lg">Cooldown</h3>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                <p className="mb-4">
                  Evaluation and feedback, pausing to assess outcomes and recovering insights for the next cycle of
                  growth.
                </p>
                <p>
                  The cooldown mirrors evaluation and feedback: pausing to breathe, assessing outcomes, and recovering
                  insights for the next cycle. Through this rhythm of warm-up, workout, accessory work, and cooldown,
                  I've learned that design, like fitness, is a continuous practice of growth. Each project builds
                  endurance, empathy, and clarity of thought. Whether I'm developing UX strategies, conducting research,
                  or designing for impact, I approach every challenge with the mindset of an athlete: disciplined in
                  process, flexible in execution, and always striving for progress over perfection.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <Footer />
    </div>
  );
};
export default About;
