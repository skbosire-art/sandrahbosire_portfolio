import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Target, Droplets, Zap, Bell, Search, Users, ClipboardList, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

const WaterPumping = () => {
  const objectives = [
    {
      icon: Bell,
      title: "SMS Water Level Alerts",
      description: "Indicate water level in tanks via SMS notifications"
    },
    {
      icon: Zap,
      title: "Automatic Pump Control",
      description: "Automatically turn the pump on and off based on water levels"
    },
    {
      icon: Droplets,
      title: "Real-time Tracking",
      description: "Allow real-time tracking of the water pumping process"
    }
  ];

  const researchMethods = [
    {
      icon: Search,
      title: "Desktop Research",
      description: "Extensively reviewed previous academic works and examined solutions proposed by previous scholars"
    },
    {
      icon: Users,
      title: "Persona Development",
      description: "Developed a main persona to represent the target audience as a foundation for the solution"
    },
    {
      icon: MessageSquare,
      title: "Interviews",
      description: "Conducted interviews with homeowners to gain better understanding of the problem"
    },
    {
      icon: ClipboardList,
      title: "Survey",
      description: "Administered questionnaires to homeowners to gather quantitative data"
    }
  ];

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

          {/* Hero Section */}
          <div className="mb-16 animate-in">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-4xl md:text-5xl font-bold">Automated Water Pumping System</h1>
              <span className="text-sm text-muted-foreground">2022</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-8">
              <Badge variant="secondary">IoT</Badge>
              <Badge variant="secondary">System Design</Badge>
              <Badge variant="secondary">Sustainability</Badge>
            </div>
            <div className="aspect-video rounded-lg overflow-hidden mb-8">
              <img 
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=600&fit=crop" 
                alt="Water Pumping System" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Project Description */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-4">Project Description</h4>
            <p className="text-lg text-muted-foreground leading-relaxed">
              This is a personal project that involved the development of an IoT system designed to automate the switching on and off of a water pump for home owners. The primary goal of this project was to promote energy and water conservation. By implementing this system, home owners can effectively manage their water usage and reduce unnecessary energy consumption. The IoT technology enables the water levels to be monitored remotely, allowing users to conveniently turn it on or off based on their needs. This innovative solution not only provides convenience but also contributes to a more sustainable lifestyle.
            </p>
          </section>

          {/* Tools Used */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-4">Tools Used</h4>
            <div className="flex flex-wrap gap-3">
              <Badge className="text-base py-2 px-4">C++</Badge>
              <Badge className="text-base py-2 px-4">Arduino</Badge>
              <Badge className="text-base py-2 px-4">Miro</Badge>
              <Badge className="text-base py-2 px-4">Python</Badge>
            </div>
          </section>

          {/* Problem Statement */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-4">Problem Statement</h4>
            <Card className="bg-muted/50">
              <CardContent className="p-6">
                <p className="text-lg leading-relaxed mb-4">
                  There is a significant challenge concerning water and energy conservation, particularly in the context of overhead tanks. Numerous homeowners are experiencing electricity and water wastage due to ineffective monitoring of water levels in their tanks. There is a common issue of inefficient pumping practices, including pumping when tanks are already empty or waiting for overflow, resulting in unnecessary wastage. The lack of awareness on proper monitoring techniques leads some individuals to resort to intuitive but inefficient methods, such as frequently switching the pump on and off.
                </p>
                <p className="text-lg leading-relaxed">
                  Consequently, the manual process of checking water levels is laborious, often requiring the use of ladders, posing safety risks for residents. This widespread problem not only results in substantial water losses during spillages but also leads to inconveniences when tanks run out of water. Consequently, there is a pressing need for an effective water level tracking system to address these issues and promote sustainable water and energy practices within the community.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Objectives */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-6">Objectives</h4>
            <div className="grid md:grid-cols-3 gap-6">
              {objectives.map((objective, index) => (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <objective.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{objective.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{objective.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Research Methods */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-6">Research Methods</h4>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {researchMethods.map((method, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <method.icon className="w-5 h-5 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{method.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{method.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card className="bg-muted/50">
              <CardContent className="p-6">
                <p className="text-lg leading-relaxed">
                  In my research, I extensively reviewed previous academic works and examined the solutions proposed by previous scholars. Additionally, I conducted interviews and administered questionnaires to homeowners in order to gain a better understanding of the problem at hand. Based on the information gathered, I developed a main persona to represent the target audience and used this as a foundation to devise a solution.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Solution */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-4">Solution</h4>
            <Card className="bg-muted/50">
              <CardContent className="p-6">
                <p className="text-lg leading-relaxed">
                  The proposed solution suggests having two stations for the homeowner's convenience. One station would be located locally at home, allowing the homeowner to physically manipulate it. This local station would provide a hands-on approach for the homeowner to control and manage water pumping operations. On the other hand, the second station would be a remote station accessible through SMS notifications. This remote station would enable the homeowner to monitor and receive alerts about water levels from a distance, providing convenience and flexibility. With this setup, the homeowner could efficiently manage their water system both on-site and remotely, ensuring optimal water and energy conservation.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Design Methods */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-4">Design Methods</h4>
            <Card className="bg-muted/50">
              <CardContent className="p-6">
                <p className="text-lg leading-relaxed">
                  The proposed solution led to a comprehensive requirements analysis for the system, followed by the creation of system design elements such as use case models, flow of events, sequence flow models, and more. These steps were taken to provide clear guidance for the systematic development of the system. A lot of iteration was involved throughout the process.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Outcomes */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-4">Outcomes</h4>
            <Card className="bg-muted/50">
              <CardContent className="p-6">
                <p className="text-lg leading-relaxed">
                  In this water management system, a water reservoir positioned at the bottom is equipped with a pump to lift water to a topmost tank. A 2-channel relay, serving as a contact breaker between an Arduino and the pump, is employed to initiate pump activation or deactivation based on water levels. When the liquid level falls below 20%, the Arduino triggers the relay to switch on the pump and sends a GSM message alerting users that the water level is below 20%. An ultrasonic sensor within the topmost tank continually communicates the liquid level to the Arduino in percentage and is also displayed on the serial monitor. Conversely, when the water level surpasses 80%, the Arduino instructs the relay to turn off the pump and sends a message through GSM notifying the user that the pumping process has ended. Additionally, a 16*2 LCD display linked to the Arduino visually displays the current water percentage in the tank, providing a comprehensive monitoring solution for water levels. It should be noted that during the pumping process, the GSM alerts the user when the pumping reaches 50%, and users can inquire about the water level at any time by sending the word "Status."
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Learnings */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-4">Learnings</h4>
            <Card className="bg-muted/50">
              <CardContent className="p-6">
                <p className="text-lg leading-relaxed">
                  In this project a contactless, easy to use ultrasonic and GSM based water level monitoring system was presented. The system took advantage of the reflective property of ultrasonic waves as well as the long distance the ultrasonic waves covers. The system was successfully designed and implemented. The system notified the user of the water level whenever it was prompted. During the pumping process it notified the user at the beginning of the pumping process, when the water level was halfway and when the tank was full.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Recommendations */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-4">Recommendations</h4>
            <Card className="bg-muted/50">
              <CardContent className="p-6">
                <p className="text-lg leading-relaxed">
                  Recommendations include incorporating the HC-05 Bluetooth module to enable wireless transmission of readings from the ultrasonic sensor. Additionally, integrating the system with solar power is suggested to enhance energy efficiency and reduce electricity consumption.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Navigation */}
          <div className="flex justify-between pt-8 border-t">
            <Button asChild variant="outline">
              <Link to="/case-studies">
                <ArrowLeft className="mr-2 w-4 h-4" />
                All Case Studies
              </Link>
            </Button>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default WaterPumping;
