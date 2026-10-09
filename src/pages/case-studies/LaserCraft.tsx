import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import coverAsset from "@/assets/lasercraft-manual-cover-cropped.png.asset.json";
import layersAsset from "@/assets/lasercraft-pooh-layers.jpg.asset.json";
import layerAsset from "@/assets/lasercraft-pooh-layer.jpg.asset.json";
import assembledAsset from "@/assets/lasercraft-pooh-assembled.jpg.asset.json";
import design1Asset from "@/assets/lasercraft-design-1.png.asset.json";
import design2Asset from "@/assets/lasercraft-design-2.png.asset.json";
import design3Asset from "@/assets/lasercraft-design-3.png.asset.json";
import design4Asset from "@/assets/lasercraft-design-4.png.asset.json";

const summary = [
  { label: "Role", text: "Technical writer, researcher and information designer. I rebuilt the manual for my TWC501 technical communication course at ASU." },
  { label: "Tools", text: "Universal Laser Systems 75W CO2 cutter, Adobe Illustrator and the Universal Control Panel. Research with the Makerspace Director, students, staff and other ASU makerspaces." },
  { label: "Impact", text: "The ASU Makerspace at Hayden Library adopted the revamped Intro to Laser Cutting manual." },
];

const problems = [
  { title: "Safety was hard to scan", text: "The fire rules sat in one dense block of text, easy to skim past." },
  { title: "Software steps did not match students", text: "The steps leaned on screenshots that did not match the software students actually use." },
  { title: "Plenty on what was safe, little on what suited a project", text: "The original listed safe and dangerous materials, but not which material fit a project." },
  { title: "Machine and control panel steps were unclear", text: "Beginners had to decode the control panel and focus view from small screenshots." },
];

const decisions = [
  { title: "Sort materials by risk", lines: ["I split materials into a green safe table and a red dangerous table.", "Each hazard keeps its cause and consequence, so users learn why, not just what."] },
  { title: "Teach the software path students use", lines: ["I rebuilt file setup as a numbered Illustrator walkthrough.", "It covers document size, 0.001 pt strokes, text converted to outlines, grayscale images and print settings, each with a screenshot."] },
  { title: "Show the machine, then the software", lines: ["I added labeled machine anatomy, a controls guide and a Universal Control Panel walkthrough.", "Photos of the red pointer landing on the material help beginners match the screen to the machine."] },
  { title: "Build from my own manual", lines: ["I followed the revamped steps to make the layered pieces.", "The builds gave me a way to check the manual and the material research against real cuts."] },
];

const photos = [
  {
    src: layerAsset.url,
    alt: "A single laser-cut wooden layer of Winnie the Pooh eating from a honey pot, black outline against white fill",
    caption: "One layer on its own",
  },
  {
    src: layersAsset.url,
    alt: "Four flat laser-cut wooden Winnie the Pooh layers laid out on carpet, each engraved with a different scene",
    caption: "Four flat wood cuts, one scene each",
  },
  {
    src: assembledAsset.url,
    alt: "The assembled multi-layer wooden Winnie the Pooh piece, stacked so the engraved scenes read as one figure with depth",
    caption: "Stacked, the wood layers read as one figure with depth",
  },
];

const designs = [
  {
    src: design1Asset.url,
    alt: "Illustrator spread showing red die-cut outlines of the Winnie the Pooh silhouette with internal peek-through window holes on both panels",
    caption: "Cut lines and peek-through windows",
  },
  {
    src: design2Asset.url,
    alt: "Illustrator spread with red dielines and blue line art: Winnie the Pooh, Piglet and Tigger in a hot air balloon basket above, Pooh on a tricycle carrying Piglet below",
    caption: "Scene layer: hot air balloon and tricycle",
  },
  {
    src: design3Asset.url,
    alt: "Illustrator spread with red dielines and blue line art: Winnie the Pooh, Piglet, Tigger and Eeyore resting together above, the same group riding a toy train below",
    caption: "Scene layer: resting together and the toy train",
  },
  {
    src: design4Asset.url,
    alt: "Illustrator spread with red outlines: the left panel is a solid outer bear silhouette, the right panel adds several interior cutout window paths",
    caption: "Outer shell and window cut paths",
  },
];

const LaserCraft = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        <article className="pt-32 pb-20 px-6">
          <div className="container mx-auto max-w-4xl">
            <Button asChild variant="ghost" className="mb-8">
              <Link to="/case-studies">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Case Studies
              </Link>
            </Button>

            <header className="mb-16">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                <h1 className="text-4xl md:text-5xl font-bold break-words">LaserCraft: from flat to form</h1>
                <span className="text-muted-foreground shrink-0">2025</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                <Badge variant="secondary">Technical Documentation</Badge>
                <Badge variant="secondary">Information Design</Badge>
                <Badge variant="secondary">Research</Badge>
              </div>
              <p className="text-xl text-muted-foreground leading-relaxed">
                How might we help a first-time student walk up to the Makerspace laser cutter, finish a safe cut, and know which material to choose when a flat design needs to become a 3D object?
              </p>
            </header>

            <div className="mb-16">
              <img
                src={coverAsset.url}
                alt="Intro to Laser Cutting manual for the ASU Makerspace at Hayden Library, written by Sandrah Bosire, shown on two tablet screens"
                className="w-full rounded-lg"
              />
            </div>

            <section className="mb-16">
              <h4 className="text-3xl font-semibold mb-6">Executive Summary</h4>
              <div className="grid md:grid-cols-3 gap-6">
                {summary.map((item, index) => (
                  <div key={item.label} className="bg-card border rounded-lg p-6 text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="font-bold text-primary text-xl">{index + 1}</span>
                    </div>
                    <h3 className="font-semibold mb-2 text-xl">{item.label}</h3>
                    <p className="text-sm text-muted-foreground">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-16">
              <h4 className="text-3xl font-semibold mb-6">Discovery &amp; Research</h4>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I started where a new user starts. I used the laser cutter myself and wrote down every spot where I got stuck. Then I interviewed the Makerspace Director, Victor Surovec, along with students and staff, and visited other makerspaces across ASU to see how their manuals handled the same machine.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">Four problems kept coming up:</p>
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                {problems.map((p) => (
                  <div key={p.title} className="bg-card border rounded-lg p-6">
                    <h3 className="font-semibold mb-2 text-lg">{p.title}</h3>
                    <p className="text-sm text-muted-foreground">{p.text}</p>
                  </div>
                ))}
              </div>
              <div className="bg-muted/50 p-8 rounded-lg">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The original manual was a set of photographed printouts. Most of the facts were there. The problem was finding them at the moment a beginner needs them.
                </p>
              </div>
            </section>

            <section className="mb-16">
              <h4 className="text-3xl font-semibold mb-6">Iterative Design &amp; Architecture</h4>
              <div className="space-y-4 mb-8">
                {decisions.map((d, index) => (
                  <div key={d.title} className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">{index + 1}</div>
                    <div className="min-w-0">
                      <h4 className="font-semibold">{d.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {d.lines[0]}<br />
                        {d.lines[1]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To decide which material the manual should recommend for 3D builds, I wrote a feasibility report comparing acrylic, wood, pressboard and cork on cut quality, durability, ease of use and safety. The evidence was an interview and a material demonstration with the Makerspace Director, the manufacturer's guide, and makerspace and community guides. Acrylic ranked first, wood second, pressboard best for prototyping and cork best for decoration. I also wrote a white paper that pulls together published studies on focal position, power and speed for wood and acrylic. Its parameter ranges are starting points to test on the machine, not settings I verified.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The layered build started in Illustrator. These spreads show the cut files behind the wooden piece. Red paths mark the cut lines, blue paths carry the scenes.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {designs.map((design) => (
                  <figure key={design.src}>
                    <img
                      src={design.src}
                      alt={design.alt}
                      loading="lazy"
                      className="w-full aspect-[4/3] object-contain rounded-lg"
                    />
                    <figcaption className="text-sm text-muted-foreground mt-2">{design.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section className="mb-16">
              <h4 className="text-3xl font-semibold mb-6">Final Solution &amp; Prototypes</h4>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The finished manual runs 18 pages and walks a beginner through safety, materials, file setup, machine setup and the first cut. The feasibility report and the white paper sit behind it as appendices.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I also built what the manual teaches. I laser cut layered Winnie the Pooh reliefs in two materials: wood, with each layer engraved with its own scene, and white and black acrylic. Stacked, the flat cuts read as one figure with real depth.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                The artwork started from a template, so the character designs are Disney's and the starting file is not mine. My work was the build. I reworked the cut paths and layer order for the 75W cutter, added and edited engraved details, color coded the cut and engrave lines, and chose the materials and tuned the settings.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                {photos.map((photo) => (
                  <figure key={photo.src}>
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="w-full aspect-[3/4] object-cover rounded-lg"
                    />
                    <figcaption className="text-sm text-muted-foreground mt-2">{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-8">Built to test the manual and the material research. Not a user test.</p>
              <div className="flex flex-wrap gap-4">
                <Button asChild variant="outline">
                  <a href="#">Download the manual (PDF)</a>
                </Button>
                <Button asChild variant="outline">
                  <a href="#">Read the white paper</a>
                </Button>
                <Button asChild variant="outline">
                  <a href="#">Read the feasibility report</a>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Links pending</p>
            </section>

            <section className="mb-16 bg-muted/50 p-8 rounded-lg">
              <h4 className="text-3xl font-semibold mb-6">Reflections &amp; Outcomes</h4>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                The Makerspace at Hayden Library adopted the revamped manual.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                If I rebuilt it, I would group safety by moment: before you cut, while the laser runs, and if something goes wrong. Then I would repeat the fire steps next to the Start button, where a beginner actually needs them.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The manual teaches the 2D workflow. The feasibility report points toward 3D, and my layered builds are the first physical test of it. The next version should add a section on layered and assembled builds, using the material ranking as its guide.
              </p>
            </section>

            <div className="border-t pt-8 flex flex-wrap justify-between items-center gap-4">
              <Button asChild variant="outline">
                <Link to="/case-studies">
                  <ArrowLeft className="mr-2 w-4 h-4 shrink-0" />
                  Back to Case Studies
                </Link>
              </Button>
              <Button asChild variant="outline" className="max-w-full h-auto min-h-10 whitespace-normal text-left">
                <Link to="/case-studies/design-through-decades">
                  Next: Design Through the Decades
                  <ArrowLeft className="ml-2 w-4 h-4 rotate-180 shrink-0" />
                </Link>
              </Button>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default LaserCraft;
