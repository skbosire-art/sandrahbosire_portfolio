import { useState } from "react";
import { ImageOff } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import PhotoFlipGallery from "@/components/about/PhotoFlipGallery";
import kenyanFlag from "@/assets/about/kenyan-flag.webp";
import aiChallengeGold from "@/assets/about/ai-challenge-gold.webp";
import speakingAtThePodium from "@/assets/about/speaking-at-the-podium.webp";
import phxDemo from "@/assets/about/phx-demo.webp";

const photos = [
  {
    src: "/lovable-uploads/3497523f-db83-4551-ab79-595cb91f3fd4.jpg",
    alt: "Sandrah Bosire helping with usability testing on the ASU campus",
    title: "Testing in another world",
    caption: "Usability testing for Dreamscape, an experience for geography students at ASU.",
  },
  {
    src: "/lovable-uploads/8bacd5d9-66ee-44a7-886d-606c323a841d.jpg",
    alt: "Sandrah Bosire during a boxing workout",
    title: "A different kind of sprint",
    caption: "Boxing reminds me to adjust mid-round. That comes in handy during design iterations, too.",
  },
  {
    src: "/lovable-uploads/1bb01d29-3169-4d5b-a471-a7f180ca4a84.jpg",
    alt: "Sandrah Bosire about to bungee jump at the Nile",
    title: "The moment before the jump",
    caption: "At the Nile, right before the bungee cord took over.",
  },
  {
    src: "/lovable-uploads/81775a1a-785b-4b52-a9a1-4ff3e005e355.jpg",
    alt: "Sandrah Bosire with her colleagues at Rohde & Schwarz",
    title: "The people behind the product",
    caption: "With my former teammates at Rohde & Schwarz.",
  },
  {
    src: "/lovable-uploads/b26ea8e1-615e-4b91-9b2a-c26acdfb0c95.png",
    alt: "Sandrah Bosire judging a CrossFit competition in Rwanda",
    title: "Calling the reps",
    caption: "Judging at the annual CrossFit competition in Rwanda.",
  },
  {
    src: "/lovable-uploads/5ad9745d-9a14-4aef-9ea1-bb919ab4374f.jpg",
    alt: "Sandrah Bosire on a sunset cruise on the Zambezi River",
    title: "A slower kind of adventure",
    caption: "Taking in the sunset from the Zambezi River.",
  },
  {
    src: kenyanFlag,
    alt: "Sandrah Bosire holding the Kenyan flag in a hall lined with flags",
    title: "A little piece of home",
    caption: "Holding the Kenyan flag among flags from around the world.",
  },
  {
    src: aiChallengeGold,
    alt: "The Spectrum & Waves team holding a ceremonial check for the $15,000 Gold Award",
    title: "Gold for Spectrum & Waves",
    caption: "My team took home the $15,000 Gold Award at the North American AI Challenge.",
  },
  {
    src: speakingAtThePodium,
    alt: "Sandrah Bosire speaking into a microphone next to a podium",
    title: "At the microphone",
    caption: "A moment from a live presentation.",
  },
  {
    src: phxDemo,
    alt: "Sandrah Bosire gesturing beside a screen listing 12 public data sources",
    title: "Behind the demo",
    caption: "Walking through the public data sources behind a project demo.",
  },
];

function AboutPhoto({ src, alt, shape, eager = false }: { src: string; alt: string; shape: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  const frame = `w-full rounded-card ${shape}`;

  return failed ? (
    <span className={`${frame} grid place-content-center justify-items-center gap-2 px-4 text-center text-sm text-muted-foreground`}>
      <ImageOff aria-hidden="true" className="size-5" />
      <span>Photo unavailable: {alt}</span>
    </span>
  ) : (
    <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} className={`${frame} block object-cover`} />
  );
}

const About = () => {
  return <div className="min-h-screen">
      <Navigation />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
      {/* Hero Image and About Content Section */}
      <section className="section-space px-5 sm:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
            <figure className="min-w-0">
              <AboutPhoto src="/lovable-uploads/931c6541-17af-4277-8bfc-c2099d7be184.jpg" alt="Sandrah Bosire standing next to a canal in Amsterdam" shape="aspect-[5/4]" eager />
              <figcaption className="type-label mt-3 text-muted-foreground">Canalside in Amsterdam</figcaption>
            </figure>
            <div className="min-w-0">
              <p className="type-label text-primary">Hi, I’m Sandrah Bosire</p>
              <p className="mt-3 text-pretty font-display text-3xl leading-tight text-cream sm:text-4xl">
                I’m a designer and researcher with a computer science background and a soft spot for good questions.
              </p>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>I'm finishing a master's in user experience design at ASU. I also work as a UX engineer at the university's Cloud Innovation Center, where I design and build AI products with the people who will use them. This fall I was a Principled Engineering Fellow too, researching how designers and AI work together and what ethical design should look like.</p>
                <p>Earlier, I helped cut design turnaround from three sprint cycles to one at Rohde &amp; Schwarz. My research has taken me from studying how AI is used in judicial systems with the World Bank's DE JURE initiative to fieldwork on accessible public transit in Kenya with Digital Matatus. I also co-founded GlobalBridgeX, where we build responsible AI frameworks for small and medium businesses.</p>
              </div>
              <Button asChild className="mt-7 w-full sm:w-auto" size="lg">
                <a href="/Kwamboka_Bosire_Resume.pdf" download>Download Resume</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section Separator */}
      <div className="px-5 sm:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="section-separator"></div>
        </div>
      </div>

      <section aria-labelledby="side-quests-heading" className="section-space px-5 sm:px-8">
        <div className="container mx-auto max-w-6xl">
          <h2 id="side-quests-heading">A few <em className="headline-accent">side quests.</em></h2>
          <p className="mt-4 max-w-[55ch] text-pretty text-base leading-relaxed text-muted-foreground">
            A few snapshots from the lab, the boxing gym, and the places I’ve explored in between.
          </p>
          <PhotoFlipGallery photos={photos} renderPhoto={({ src, alt }) => <AboutPhoto src={src} alt={alt} shape="aspect-[4/3]" />} />
          <div className="mt-12">
            <aside className="self-center sm:col-span-2 lg:col-span-1 lg:pl-4">
              <p className="type-label text-primary">A kitchen confession</p>
              <p className="mt-3 max-w-[18ch] font-display text-4xl leading-tight text-cream">
                Cooking? Yes. <em className="headline-accent">Baking? Let’s not.</em>
              </p>
              <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-muted-foreground">
                I love experimenting with a dish. Baking is a little less forgiving.
              </p>
            </aside>
          </div>
        </div>
      </section>
      </main>

      <Footer />
    </div>;
};
export default About;
