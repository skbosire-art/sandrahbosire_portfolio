import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const About = () => {
  const skills = [
    "User Research",
    "Usability Testing",
    "Wireframing",
    "Prototyping",
    "Information Architecture",
    "Visual Design",
    "Design Systems",
    "Accessibility",
  ];

  const experience = [
    {
      role: "Senior UX Designer",
      company: "Tech Company",
      period: "2021 - Present",
      description: "Leading design initiatives for consumer products, conducting user research, and collaborating with cross-functional teams.",
    },
    {
      role: "UX Researcher",
      company: "Design Studio",
      period: "2019 - 2021",
      description: "Conducted qualitative and quantitative research to inform product decisions and improve user experiences.",
    },
    {
      role: "Junior UX Designer",
      company: "Startup Inc",
      period: "2017 - 2019",
      description: "Created wireframes, prototypes, and visual designs for web and mobile applications.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-16 animate-in">
            <h1 className="mb-6">About Me</h1>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
              <p>
                I'm a UX designer and researcher with a passion for creating intuitive, 
                user-centered digital experiences. With over 6 years of experience in the field, 
                I've helped companies of all sizes improve their products through research-driven design.
              </p>
              <p>
                My approach combines deep user empathy with strategic thinking and visual craft. 
                I believe that great design starts with understanding the people we're designing for, 
                and I'm committed to advocating for users throughout the design process.
              </p>
            </div>
          </div>

          {/* Skills */}
          <div className="mb-16 animate-in" style={{ animationDelay: "0.2s" }}>
            <h2 className="mb-8">Skills & Expertise</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="bg-secondary px-4 py-3 rounded-lg text-center text-sm font-medium"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="animate-in" style={{ animationDelay: "0.4s" }}>
            <h2 className="mb-8">Experience</h2>
            <div className="space-y-8">
              {experience.map((job, index) => (
                <div
                  key={index}
                  className="border-l-2 border-primary pl-6 pb-8 last:pb-0"
                >
                  <h3 className="text-xl font-bold mb-1">{job.role}</h3>
                  <div className="text-sm text-muted-foreground mb-2">
                    {job.company} • {job.period}
                  </div>
                  <p className="text-muted-foreground">{job.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
