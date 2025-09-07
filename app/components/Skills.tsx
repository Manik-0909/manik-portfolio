"use client";

import { Badge } from "./ui/badge";
import { motion, easeInOut } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import {
   Code2,
   Database,
   Globe,
   Server,
   Palette,
   Zap,
   GitBranch,
   Cloud,
   TestTube,
   Package,
   Smartphone,
   Monitor,
   PenTool,
} from "lucide-react";

export function Skills() {
   const { theme } = useTheme();

   const skillCategories = [
      {
         title: "Frontend",
         icon: <Monitor className="w-6 h-6" />,
         color: "from-blue-500 to-cyan-500",
         skills: [
            { name: "HTML5", icon: "🌐" },
            { name: "CSS3", icon: "🎨" },
            { name: "JavaScript", icon: "🟨" },
            { name: "React.js", icon: "⚛️" },
            { name: "Tailwind CSS", icon: "🎨" },
            { name: "Bootstrap", icon: "🅱️" },
            { name: "Material-UI", icon: "🟦" },
            { name: "Ant Design", icon: "🟧" },
            { name: "Framer", icon: "🎞️" },
            { name: "SASS/SCSS", icon: "💠" },
         ],
      },
      {
         title: "UI / Design",
         icon: <PenTool className="w-6 h-6" />,
         color: "from-pink-500 to-purple-500",
         skills: [
            { name: "Figma", icon: "🎯" },
            { name: "Adobe Creative Suite", icon: "🖌️" },
            { name: "Wireframing & Prototyping", icon: "📐" },
            { name: "Responsive Design", icon: "📱" },
            { name: "Zeplin", icon: "⚡" },
         ],
      },
      {
         title: "Tools & DevOps",
         icon: <Package className="w-6 h-6" />,
         color: "from-green-500 to-lime-500",
         skills: [
            { name: "Git/GitHub", icon: "📚" },
            { name: "Vercel / Netlify", icon: "🔺" },
            { name: "WordPress", icon: "📝" },
         ],
      },
   ];

   const technologies = [
      { name: "React", icon: "⚛️" },
      { name: "Next.js", icon: "▲" },
      { name: "TypeScript", icon: "📘" },
      { name: "Node.js", icon: "🟢" },
      { name: "PostgreSQL", icon: "🐘" },
      { name: "MongoDB", icon: "🍃" },
      { name: "Tailwind", icon: "🎨" },
      { name: "Docker", icon: "🐳" },
      { name: "AWS", icon: "☁️" },
      { name: "Git", icon: "📚" },
      { name: "Jest", icon: "🧪" },
      { name: "Figma", icon: "🎯" },
   ];

   const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
         opacity: 1,
         transition: {
            staggerChildren: 0.1,
         },
      },
   };

   const itemVariants = {
      hidden: { y: 20, opacity: 0 },
      visible: {
         y: 0,
         opacity: 1,
         transition: {
            duration: 0.5,
         },
      },
   };

   const floatingAnimation = {
      y: [-10, 10, -10],
      transition: {
         duration: 3,
         repeat: Infinity,
         ease: easeInOut,
      },
   };

   return (
      <section id="skills" className="py-20 relative overflow-hidden">
         <div className="container mx-auto px-4 relative z-10">
            <motion.div
               className="text-center mb-16"
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
            >
               <Badge variant="outline" className="mb-4">
                  Skills & Technologies
               </Badge>
               <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Tech Stack
               </h2>
               <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Technologies and tools I use to create amazing digital
                  experiences
               </p>
            </motion.div>

            <motion.div
               className="grid lg:grid-cols-3 gap-8 mb-16"
               variants={containerVariants}
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true }}
            >
               {skillCategories.map((category, index) => (
                  <motion.div
                     key={index}
                     variants={itemVariants}
                     whileHover={{ y: -8, transition: { duration: 0.3 } }}
                     className="relative overflow-hidden rounded-xl bg-card border border-border p-6 group shadow-sm hover:shadow-md transition-all duration-300"
                  >
                     <div
                        className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                     />

                     <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                           <motion.div
                              className={`p-3 rounded-lg bg-gradient-to-br ${category.color} text-white`}
                              whileHover={{ rotate: 180 }}
                              transition={{ duration: 0.3 }}
                           >
                              {category.icon}
                           </motion.div>
                           <h3 className="text-xl font-semibold">
                              {category.title}
                           </h3>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                           {category.skills.map((skill, skillIndex) => (
                              <motion.div
                                 key={skillIndex}
                                 whileHover={{ scale: 1.05 }}
                                 whileTap={{ scale: 0.95 }}
                                 className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 hover:bg-muted/80 transition-all duration-200 cursor-pointer border border-transparent hover:border-primary/20"
                              >
                                 <span className="text-lg">{skill.icon}</span>
                                 <span className="text-sm font-medium">
                                    {skill.name}
                                 </span>
                              </motion.div>
                           ))}
                        </div>
                     </div>
                  </motion.div>
               ))}
            </motion.div>

            <motion.div
               className="text-center"
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, delay: 0.3 }}
            >
               {/* <h3 className="text-xl font-semibold mb-8">Floating Tech Stack</h3>
          <div className="flex flex-wrap gap-4 justify-center max-w-4xl mx-auto">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                animate={floatingAnimation}
                style={{
                  animationDelay: `${index * 0.2}s`
                }}
                whileHover={{ 
                  scale: 1.2, 
                  rotate: 360,
                  transition: { duration: 0.4 }
                }}
                className="group"
              >
                <div className="relative">
                  <motion.div 
                    className={`w-16 h-16 bg-gradient-to-br ${theme === 'dark' ? 'from-primary/20 to-secondary/20' : 'from-primary/10 to-secondary/10'} rounded-xl flex items-center justify-center text-2xl group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300 border border-border group-hover:border-primary/30`}
                    animate={{
                      boxShadow: theme === 'dark' 
                        ? "0 0 20px rgba(255,255,255,0.1)" 
                        : "0 0 20px rgba(0,0,0,0.1)"
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {tech.icon}
                  </motion.div>
                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Badge variant="secondary" className="text-xs whitespace-nowrap">
                      {tech.name}
                    </Badge>
                  </div>
                </div>
              </motion.div>
            ))}
          </div> */}
            </motion.div>
         </div>

         {/* Animated background elements */}
         <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
               animate={{
                  x: [0, 100, 0],
                  y: [0, -50, 0],
               }}
               transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
               }}
               className={`absolute top-1/4 left-1/4 w-2 h-2 ${
                  theme === "dark" ? "bg-primary/30" : "bg-primary/20"
               } rounded-full`}
            />
            <motion.div
               animate={{
                  x: [0, -80, 0],
                  y: [0, 60, 0],
               }}
               transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 5,
               }}
               className={`absolute top-3/4 right-1/4 w-3 h-3 ${
                  theme === "dark" ? "bg-secondary/30" : "bg-secondary/20"
               } rounded-full`}
            />
         </div>
      </section>
   );
}
