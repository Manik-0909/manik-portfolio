"use client";

import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

export function Footer() {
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

   const quickLinks = [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
   ];

   const scrollToSection = (href: string) => {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: "smooth" });
   };

   return (
      <footer className="bg-muted/30 border-t border-border">
         <div className="container mx-auto px-4 py-12">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
               {/* Brand Section */}
               <div>
                  <img
                     src="./logo.svg"
                     alt="Logo"
                     className="size-20 block dark:hidden"
                  />
                  <img
                     src="./logo-dark.svg"
                     alt="Logo"
                     className="size-20 hidden dark:block"
                  />
                  <p className="text-muted-foreground mb-4">
                     UI/UX Designer & Front-End Developer creating seamless
                     digital experiences with clean code and thoughtful design.
                  </p>
                  <div className="flex gap-2">
                     {socialLinks.map((link, index) => (
                        <Button
                           key={index}
                           variant="ghost"
                           size="sm"
                           className="p-2 cursor-pointer"
                           onClick={() => window.open(link.href, "_blank")}
                        >
                           {link.icon}
                        </Button>
                     ))}
                  </div>
               </div>

               {/* Quick Links */}
               <div className="space-y-4">
                  <h4 className="font-medium">Quick Links</h4>
                  <nav className="flex flex-col space-y-2">
                     {quickLinks.map((link, index) => (
                        <button
                           key={index}
                           onClick={() => scrollToSection(link.href)}
                           className="text-left text-muted-foreground hover:text-foreground transition-colors text-sm cursor-pointer"
                        >
                           {link.label}
                        </button>
                     ))}
                  </nav>
               </div>

               {/* Contact Info */}
               <div className="space-y-4">
                  <h4 className="font-medium">Contact Info</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                     <p>Mohali, Punjab, India</p>
                     <p>
                        <a
                           href="mailto:manikgupta254@gmail.com"
                           className="w-full"
                        >
                           manikgupta254@gmail.com
                        </a>
                     </p>
                     <p>
                        <a href="tel:7006481622" className="w-full">
                           +91 7006481622
                        </a>
                     </p>
                  </div>
               </div>
            </div>

            <Separator className="my-8" />

            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
               <p className="text-sm text-muted-foreground text-center">
                  © {new Date().getFullYear()} Manik Gupta. All rights reserved.
               </p>
            </div>
         </div>
      </footer>
   );
}
