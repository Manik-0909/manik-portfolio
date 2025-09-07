"use client";

import { Button } from "./ui/button";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import { motion, easeOut, easeInOut } from "framer-motion";
import { AnimatedWorkspace } from "./AnimatedWorkspace";
const socialLinks = [
   {
      icon: <Github size={20} />,
      label: "GitHub",
      href: "https://github.com/Manik-0909",
   },
   {
      icon: <Linkedin size={20} />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/manik99/",
   },
   {
      icon: <Mail size={20} />,
      label: "Email",
      href: "mailto:manikgupta254@gmail.com",
   },
];
export function Hero() {
   const textVariants = {
      hidden: { opacity: 0, y: 30 },
      visible: {
         opacity: 1,
         y: 0,
         transition: {
            duration: 0.8,
            ease: easeOut,
         },
      },
   };

   const buttonVariants = {
      hidden: { opacity: 0, scale: 0.9 },
      visible: {
         opacity: 1,
         scale: 1,
         transition: {
            duration: 0.6,
            delay: 0.5,
            ease: easeOut,
         },
      },
   };

   const socialVariants = {
      hidden: { opacity: 0, x: -20 },
      visible: {
         opacity: 1,
         x: 0,
         transition: {
            duration: 0.6,
            delay: 0.7,
            ease: easeOut,
         },
      },
   };

   return (
      <section
         id="home"
         className="min-h-screen flex items-center pt-16 overflow-hidden"
      >
         <div className="container mx-auto px-4 py-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
               <motion.div
                  className="space-y-8"
                  initial="hidden"
                  animate="visible"
               >
                  <div className="space-y-4">
                     <motion.p
                        className="text-muted-foreground"
                        variants={textVariants}
                     >
                        Hello, I'm
                     </motion.p>
                     <motion.h1
                        className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-primary to-muted-foreground bg-clip-text text-transparent"
                        variants={textVariants}
                     >
                        Manik Gupta
                     </motion.h1>
                     <motion.h2
                        className="text-2xl md:text-3xl text-muted-foreground"
                        variants={textVariants}
                     >
                        UI/UX Designer & Front-End Developer
                     </motion.h2>
                     <motion.p
                        className="text-lg text-muted-foreground max-w-lg"
                        variants={textVariants}
                     >
                        I build responsive websites, web apps, and dashboards
                        with a focus on React, Tailwind CSS, Bootstrap, and MUI.
                        I specialize in creating user-friendly, high-performance
                        digital experiences and transforming Figma designs into
                        seamless, innovative web solutions that help businesses
                        grow.
                     </motion.p>
                  </div>

                  <motion.div
                     className="flex flex-wrap gap-4"
                     variants={buttonVariants}
                  >
                     <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                     >
                        <Button
                           className="cursor-pointer"
                           onClick={() =>
                              document
                                 .querySelector("#projects")
                                 ?.scrollIntoView({ behavior: "smooth" })
                           }
                        >
                           View My Work
                        </Button>
                     </motion.div>
                     <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                     >
                        <a
                           href="./Manik-Gupta(Frontend Developer).pdf"
                           download
                        >
                           <Button
                              variant="outline"
                              className="flex items-center gap-2 cursor-pointer"
                           >
                              <Download size={16} />
                              Download CV
                           </Button>
                        </a>
                     </motion.div>
                  </motion.div>

                  <motion.div className="flex gap-4" variants={socialVariants}>
                     {socialLinks.map((social, index) => (
                        <motion.div
                           key={index}
                           whileHover={{
                              scale: 1.1,
                              y: -2,
                              transition: { duration: 0.2 },
                           }}
                           whileTap={{ scale: 0.95 }}
                        >
                           <Button
                              variant="ghost"
                              size="sm"
                              className="cursor-pointer p-2 hover:bg-primary/10 hover:text-primary transition-colors"
                              aria-label={social.label}
                              onClick={() => window.open(social.href, "_blank")}
                           >
                              {social.icon}
                           </Button>
                        </motion.div>
                     ))}
                  </motion.div>
               </motion.div>

               <motion.div
                  className="flex justify-center lg:justify-end"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{
                     opacity: 1,
                     x: 0,
                     transition: {
                        duration: 1,
                        delay: 0.3,
                        ease: easeOut,
                     },
                  }}
               >
                  <div className="relative">
                     {/* Animated workspace illustration */}
                     <motion.div
                        className="relative z-10"
                        whileHover={{
                           scale: 1.02,
                           transition: { duration: 0.3 },
                        }}
                     >
                        <AnimatedWorkspace />
                     </motion.div>

                     {/* Background glow effect */}
                     <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 rounded-full blur-3xl"
                        animate={{
                           scale: [1, 1.1, 1],
                           opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{
                           duration: 4,
                           repeat: Infinity,
                           ease: easeInOut,
                        }}
                     />

                     {/* Floating geometric shapes */}
                     <motion.div
                        className="absolute -top-4 -right-4 w-8 h-8 bg-primary/20 rounded-lg"
                        animate={{
                           rotate: 360,
                           y: [-10, 10, -10],
                        }}
                        transition={{
                           rotate: {
                              duration: 10,
                              repeat: Infinity,
                              ease: undefined,
                           },
                           y: {
                              duration: 3,
                              repeat: Infinity,
                              ease: easeInOut,
                           },
                        }}
                     />

                     <motion.div
                        className="absolute -bottom-6 -left-6 w-6 h-6 bg-secondary/30 rounded-full"
                        animate={{
                           scale: [1, 1.2, 1],
                           opacity: [0.5, 0.8, 0.5],
                        }}
                        transition={{
                           duration: 2.5,
                           repeat: Infinity,
                           ease: easeInOut,
                           delay: 1,
                        }}
                     />

                     <motion.div
                        className="absolute top-1/2 -left-8 w-4 h-4 bg-accent/40 rounded-sm"
                        animate={{
                           rotate: [-45, 45, -45],
                           x: [-5, 5, -5],
                        }}
                        transition={{
                           duration: 4,
                           repeat: Infinity,
                           ease: easeInOut,
                           delay: 0.5,
                        }}
                     />
                  </div>
               </motion.div>
            </div>
         </div>

         {/* Background pattern */}
         <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
            <motion.div
               className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full"
               animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.1, 0.3],
               }}
               transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: easeInOut,
               }}
            />
            <motion.div
               className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full"
               animate={{
                  scale: [1.2, 1, 1.2],
                  opacity: [0.1, 0.3, 0.1],
               }}
               transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: easeInOut,
                  delay: 2,
               }}
            />
         </div>
      </section>
   );
}
