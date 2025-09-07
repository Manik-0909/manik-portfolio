"use client";

import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";
import { ExternalLink, Github } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Projects() {
   const projects = [
      {
         title: "ISTS",
         description:
            "ISTS is the US-based scholarship management platform, leading frontend development to deliver a seamless user experience, enabling students to efficiently apply for scholarships and track real-time application statuses",
         image: "./ISTS.jpeg",
         technologies: ["HTML", "CSS", "Javascript", ".Net", "Bootstrap 5"],
         live: "https://redesign.applyists.net/Account/Logon?ReturnUrl=%2f",
         featured: true,
      },
      {
         title: "MyCuba Holiday",
         description:
            "Crafting stress-free, tailor-made Cuba holidays with over 20 years of expertise—from flights and eVisas to transfers, accommodations, and small-group tours (ATOL-protected for your peace of mind).",
         image: "./cuba.jpeg",
         technologies: [
            "Next.js",
            "Supabase",
            "TypeScript",
            "User Authentication",
            "Tailwind CSS",
            "Redux",
         ],
         github: "https://github.com/Abhishek3139/the-wild-oasis-next-js",
         live: "https://mycuba.holiday/",
         featured: true,
      },

      {
         title: "Feedflow",
         description:
            "Feedflow is all about managing farmers' data, including tracking fish growth, monitoring fish predation, and generating timely farm reports along with their pond details.",
         image: "https://ridgbwplpgurbmowxrlv.supabase.co/storage/v1/object/public/cabins-images//high-backend.png",
         technologies: [
            "Next.js",
            "PostgreSQL",
            "TypeScript",
            "Prisma",
            "Material U",
            "Vercel",
         ],
         github: "https://github.com/Abhishek3139/feedflow",
         live: "https://feedflow.vercel.app/auth/login",
         featured: true,
      },
   ];

   return (
      <section id="projects" className="py-20 bg-muted/30">
         <div className="container mx-auto px-4">
            <div className="text-center mb-16">
               <Badge variant="outline" className="mb-4">
                  Portfolio
               </Badge>
               <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Featured Projects
               </h2>
               <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Here are some of my recent projects that showcase my skills
                  and expertise
               </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
               {projects.map((project, index) => (
                  <Card
                     key={index}
                     className="group overflow-hidden hover:shadow-lg transition-shadow"
                  >
                     <div className="relative overflow-hidden">
                        <ImageWithFallback
                           src={project.image}
                           alt={project.title}
                           className="w-full h-48 object-cover transition-transform group-hover:scale-105"
                        />
                        {project.featured && (
                           <Badge className="absolute top-2 left-2">
                              Featured
                           </Badge>
                        )}
                     </div>

                     <CardHeader>
                        <h3 className="font-semibold group-hover:text-primary transition-colors">
                           {project.title}
                        </h3>
                     </CardHeader>

                     <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                           {project.description}
                        </p>

                        <div className="flex flex-wrap gap-1">
                           {project.technologies.map((tech, techIndex) => (
                              <Badge
                                 key={techIndex}
                                 variant="secondary"
                                 className="text-xs"
                              >
                                 {tech}
                              </Badge>
                           ))}
                        </div>

                        <div className="flex gap-2">
                           {project?.live !== "#" && (
                              <Button
                                 size="sm"
                                 className="flex items-center gap-1 cursor-pointer"
                                 onClick={() =>
                                    window.open(project?.live, "_blank")
                                 }
                              >
                                 <ExternalLink size={14} />
                                 Live Demo
                              </Button>
                           )}
                        </div>
                     </CardContent>
                  </Card>
               ))}
            </div>

            {/* <div className="text-center mt-12">
               <Button variant="outline">View All Projects</Button>
            </div> */}
         </div>
      </section>
   );
}
