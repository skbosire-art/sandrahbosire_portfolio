import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import coverImage from "@/assets/madonna-magazine.png";
import indesignImage from "@/assets/dtd-indesign.png";
import lichtensteinImage from "@/assets/dtd-lichtenstein.jpeg";
import readingImage from "@/assets/dtd-reading.png";
import spreadsImage from "@/assets/dtd-spreads.png";
import thinkerImage from "@/assets/dtd-thinker.jpeg";
const DesignThroughDecades = () => {
  return <div className="min-h-screen">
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
              <h3 className="text-2xl font-semibold leading-none tracking-tight">Design through the decades</h3>
              <span className="text-sm text-muted-foreground">2025</span>
            </div>
            <p className="text-xl text-muted-foreground mb-4">
              Exploring the evolution of design principles and methodologies across different eras, creating a
              comprehensive visual journey through design history.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">UX Research</Badge>
              <Badge variant="secondary">UI Design</Badge>
              <Badge variant="secondary">Editorial Design</Badge>
            </div>
          </div>

          <div className="aspect-video rounded-2xl overflow-hidden bg-muted mb-12">
            <img alt="Magazine cover page titled 'Mr. Brainwash,' featuring his signature vibrant, graffiti-style artwork and a customized logo integrated into the design." className="w-full h-full object-cover" src="/lovable-uploads/efa8d10c-d8fa-44fb-a57d-1104f70b188b.png" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Role</h4>
              <p className="text-lg">UX Researcher & Editorial Designer</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Tools Used</h4>
              <p className="text-lg">Adobe InDesign, Photoshop, Illustrator</p>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h3 className="text-2xl font-semibold leading-none tracking-tight mb-9">Project overview</h3>
              <p>
                Design Through the Decades is a collaborative publication that highlights the evolution of design and
                its influence across time. The goal of the project was to select one designer or artist from an approved
                list, conduct an in-depth literature review, and present research findings through both written and
                visual design. Each student was responsible for analyzing their chosen figure's body of work, their use
                of design elements and principles, and the historical design movement or philosophy with which their
                work most closely aligns.
              </p>
            </section>

            <section className="mb-12">
               <h3 className="text-2xl font-semibold leading-none tracking-tight mb-9">Problem definition</h3>
              <p>
                The challenge of this project began with selecting an artist from a catalog of pre-approved names
                provided by the instructor. Each student was required to choose a unique figure and develop a
                research-based article, logo, and magazine layout that captured the essence of their work. I decided on
                Mr. Brainwash (Thierry Guetta) because his approach to making art is inclusive. The project required me
                to translate an academic research paper that would later be published in a collaborative publication -
                Design through the Decades. Beyond the literature review, we were tasked with creating scholarly content
                about art and design history in a manner that pays homage to Mr. Brainwash's belief that "art is for
                everyone."
              </p>
            </section>

            <section className="mb-12">
               <h3 className="text-2xl font-semibold leading-none tracking-tight mb-9">Process overview</h3>
              
              <div className="mb-12">
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-6">Project Roadmap</h4>
                <div className="relative pl-8">
                  {/* Vertical line */}
                  <div className="absolute left-3 top-6 bottom-6 w-0.5 bg-border"></div>
                  
                  {/* Milestone 1 */}
                  <div className="relative mb-8 animate-fade-in">
                    <div className="absolute left-[-2rem] top-1 w-6 h-6 rounded-full bg-primary border-4 border-background shadow-lg"></div>
                    <div className="ml-4">
                      <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-2">
                        September
                      </div>
                      <h5 className="text-lg font-semibold text-foreground mb-1">Research Paper</h5>
                      <p className="text-sm text-muted-foreground">
                        Conducted extensive literature review and research on Mr. Brainwash
                      </p>
                    </div>
                  </div>

                  {/* Milestone 2 */}
                  <div className="relative mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                    <div className="absolute left-[-2rem] top-1 w-6 h-6 rounded-full bg-primary border-4 border-background shadow-lg"></div>
                    <div className="ml-4">
                      <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-2">
                        October
                      </div>
                      <h5 className="text-lg font-semibold text-foreground mb-1">Logo Design</h5>
                      <p className="text-sm text-muted-foreground">
                        Created custom typographic logo variations for Design Through the Decades
                      </p>
                    </div>
                  </div>

                  {/* Milestone 3 */}
                  <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <div className="absolute left-[-2rem] top-1 w-6 h-6 rounded-full bg-primary border-4 border-background shadow-lg"></div>
                    <div className="ml-4">
                      <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-2">
                        October - November
                      </div>
                      <h5 className="text-lg font-semibold text-foreground mb-1">Magazine Design</h5>
                      <p className="text-sm text-muted-foreground">
                        Designed and finalized 18-page magazine spread with unique layouts
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p>
                This project unfolded through several key stages, starting with extensive research and writing on Mr.
                Brainwash (Thierry Guetta). I conducted a thorough literature review and gathered reference photographs
                from his museum in Los Angeles, resulting in a scholarly paper that examined his background, artistic
                philosophy, and contributions to the field of design history. My aim was to analyze how his work
                reflects principles of accessibility, remix culture, and postmodern design. After finalizing the article
                and incorporating feedback from two editors, I transitioned to the visual design phase. I began by
                creating a typographic logo for "Design Through the Decades," exploring various logo variations that
                captured the theme of design evolution. Once I finished the logo, I applied it to a series of magazine
                 cover and back page concepts, utilizing distinct grid systems to assess hierarchy and composition.
              </p>
              <div className="aspect-[4/3] rounded-xl overflow-hidden my-6">
                <img src={indesignImage} alt="Sample InDesign workspace showing the layered process used to build the magazine layout, including visible panels for text, images, and graphic elements." className="w-full h-full object-contain" />
              </div>
            </section>

            <section className="mb-12">
               <h3 className="text-2xl font-semibold leading-none tracking-tight mb-9">Research highlights</h3>
              <p>
                The research and discovery phase combined both academic investigation and creative exploration. To build
                a foundation for my written article, I conducted an extensive literature review on Mr. Brainwash's
                background, artistic influences, and contributions to contemporary art and design. I analysed gallery
                archives, interviews, and critical reviews of his major exhibitions. To gain a more personal
                understanding of his work, I visited the Mr. Brainwash Museum in Los Angeles, where I had the
                opportunity to photograph his installations and experience his art in person. That immersive visit
                helped me understand how he uses color, layering, scale, and typography to encourage interaction with
                his art. Additionally, his reimagining of famous art, such as the Mona Lisa (the museum has an entire
                wall dedicated to different variations of the Mona Lisa) or the Great Wave of Kanagawa, reiterated his
                democratization of art, making it accessible to everyone.
              </p>
              <p>
                Alongside the academic research, I explored the creative side of the project through visual
                experimentation. I developed multiple typographic logo concepts for Design Through the Decades and
                designed several magazine covers and layout drafts inspired by Mr. Brainwash's expressive, collage-like
                aesthetic.
              </p>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted my-6">
                <img src={lichtensteinImage} alt="Life-size installation inspired by Roy Lichtenstein's Living Room, designed with bold black outlines, Ben-Day dots, and bright pop-art colors. Sandrah Bosire is seated on the patterned sofa within the cartoon-like room, surrounded by stylized furniture and graphic decor that recreate the iconic Lichtenstein interior." className="w-full h-full object-cover" />
              </div>
            </section>

            <section className="mb-12">
               <h3 className="text-2xl font-semibold leading-none tracking-tight mb-9">Deliverables</h3>
              <p>
                This project integrated both research-driven insights and design-centric deliverables, showcasing a
                harmonious blend of academic rigor and creative expression. The first component was a scholarly article,
                comprising 1,200 to 1,500 words, meticulously crafted in APA format. This piece delved into the artistic
                journey of Mr. Brainwash, highlighting his unique design principles and cultural impact within the
                contemporary art scene. In addition to the article, I developed a custom typographic logo for "Design
                Through the Decades." The process involved creating five distinct logo variations, in which I
                experimented with various typefaces to encapsulate the theme of design evolution while embodying the
                vibrant, layered essence characteristic of Mr. Brainwash's artwork. Finally, I developed five different
                front and back cover variations, each based on a unique grid system, to test hierarchy, image placement,
                and typographic flow. I then created a complete 18-page magazine spread, ensuring each spread featured a
                distinct layout to maintain visual rhythm and guide the reader's movement naturally through the content.
              </p>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted my-6">
                <img alt="A man seated and reading a copy of Mr. Brainwash's Design Through the Decades magazine." className="w-full h-full object-cover" src="/lovable-uploads/b9c04ecf-e970-474f-a519-6aeb4c6deffe.png" />
              </div>
            </section>

            <section className="mb-12">
              <h3 className="text-2xl font-semibold leading-none tracking-tight mb-9">Results</h3>
              <p>
                I refined alignment, spacing, and visual balance across the magazine, ensuring a strong sense of
                structure while allowing for creative movement within each spread. I also incorporated the Design
                Through the Decades logo directly into the cover imagery, echoing how Mr. Brainwash creates life-sized
                installations that invite people to step into the artwork itself. The final result was a high-fidelity,
                professional magazine that successfully blended research and design. The layout felt cohesive yet
                dynamic, with varied spreads that kept readers visually engaged while maintaining consistency in
                typography, tone, and visual rhythm.
              </p>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted my-6">
                <img alt="Sample pages from the Mr. Brainwash: Design Through the Decades magazine, showing a mix of typography, and graphics across the spreads." className="w-full h-full object-cover" src="/lovable-uploads/17d7b859-8078-4734-9ab8-1b235e7789d5.png" />
              </div>
            </section>

            <section className="mb-12">
               <h3 className="text-2xl font-semibold leading-none tracking-tight mb-9">Reflections</h3>
              <p>
                Incorporating collaborative design critique sessions earlier in the process could significantly enhance
                the research and design experience. Stepping away from your own work can be daunting, yet gaining fresh
                eyes on your project is often the key to uncovering hidden flaws. After pouring countless hours into
                crafting every detail, it's easy for your perspective to become blurred. Early collaboration would
                foster richer dialogues between research and visual storytelling, helping one connect their individual
                design decisions to the larger canvas of design movements and creative practices.
              </p>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted my-6">
                <img src={thinkerImage} alt="A white sculpture styled after Rodin's The Thinker sits inside a display case, holding an open book titled 'How to Get Control of Your Time and Your Life,' with a retro blue Hitachi television placed at its base. Behind the sculpture, a gallery wall is filled with multiple framed pop-art portraits in Mr. Brainwash's signature style." className="w-full h-full object-cover" />
              </div>
            </section>
          </div>
        </div>
      </article>

      <Footer />
    </div>;
};
export default DesignThroughDecades;