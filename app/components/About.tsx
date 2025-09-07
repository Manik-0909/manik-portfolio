"use client";

import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Code2, Layout, Lightbulb, Users, Zap } from "lucide-react";

export function About() {
   const highlights = [
      {
         icon: <Layout className="w-6 h-6" />,
         title: "UI/UX Focused",
         description:
            "Designing intuitive, user-friendly interfaces that enhance experiences",
      },
      {
         icon: <Code2 className="w-6 h-6" />,
         title: "Clean Development",
         description:
            "Writing responsive, scalable, and maintainable code with modern frameworks",
      },
      {
         icon: <Lightbulb className="w-6 h-6" />,
         title: "Creative Problem Solver",
         description:
            "Turning complex challenges into simple and impactful digital solutions",
      },
      {
         icon: <Zap className="w-6 h-6" />,
         title: "Adaptive Learner",
         description:
            "Constantly evolving with new design trends and web technologies",
      },
   ];

   return (
      <section id="about" className="py-20 bg-muted/30">
         <div className="container mx-auto px-4">
            <div className="text-center mb-16">
               <Badge variant="outline" className="mb-4">
                  About Me
               </Badge>
               <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Designing Interfaces, Developing Experiences
               </h2>
               <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  I combine design and development to craft modern, responsive,
                  and user-focused digital experiences. From intuitive
                  interfaces to seamless code, I transform ideas into impactful
                  web solutions.
               </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
               {highlights.map((highlight, index) => (
                  <Card key={index} className="text-center p-6">
                     <CardContent className="space-y-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto text-primary">
                           {highlight.icon}
                        </div>
                        <h3 className="font-semibold">{highlight.title}</h3>
                        <p className="text-sm text-muted-foreground">
                           {highlight.description}
                        </p>
                     </CardContent>
                  </Card>
               ))}
            </div>

            <div className="max-w-4xl mx-auto">
               <div className="grid md:grid-cols-2 gap-12">
                  <div>
                     <h3 className="text-xl font-semibold mb-4">My Journey</h3>
                     <p className="text-muted-foreground mb-6">
                        My journey started with a passion for design, exploring
                        how thoughtful interfaces can transform user
                        experiences. As I grew, I embraced front-end
                        development, learning React, Tailwind, and modern
                        frameworks to bring designs to life. Combining UI/UX
                        design with development, I now focus on creating
                        responsive websites, dashboards, and applications that
                        are visually engaging, intuitive, and impactful for
                        businesses.
                     </p>
                     <p className="text-muted-foreground">
                        I believe in continuous learning and staying up-to-date
                        with the latest industry trends. Outside of my full-time
                        work, I take on freelance projects and enjoy mentoring
                        fellow developers, sharing knowledge, and helping others
                        grow.
                     </p>
                  </div>

                  <div>
                     <h3 className="text-xl font-semibold mb-4">Experience</h3>
                     <div className="space-y-4">
                        <div className="border-l-2 border-primary/20 pl-4">
                           <div className="flex justify-between items-start mb-2">
                              <h4 className="font-medium">
                                 Front-End Developer
                              </h4>
                              <Badge variant="secondary">2023 - Present</Badge>
                           </div>
                           <p className="text-sm text-muted-foreground">
                              Ensuesoft Private Limited
                           </p>
                        </div>

                        <div className="border-l-2 border-primary/20 pl-4">
                           <div className="flex justify-between items-start mb-2">
                              <h4 className="font-medium">
                                 6 - Month PHP Training
                              </h4>
                              <Badge variant="secondary">2020</Badge>
                           </div>
                           <p className="text-sm text-muted-foreground">
                              Solitaire Infosys Private Limited
                           </p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
