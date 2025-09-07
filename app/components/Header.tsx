"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { Menu, X } from "lucide-react";

export function Header() {
   const [isMenuOpen, setIsMenuOpen] = useState(false);

   const navItems = [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
   ];

   const scrollToSection = (href: string) => {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
   };

   return (
      <header className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-md border-b border-border z-50">
         <div className="container mx-auto px-4 py-1 flex items-center justify-between">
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

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
               {navItems.map((item) => (
                  <button
                     key={item.label}
                     onClick={() => scrollToSection(item.href)}
                     className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                     {item.label}
                  </button>
               ))}
            </nav>

            {/* Theme Toggle and Mobile Menu */}
            <div className="flex items-center gap-2">
               <ThemeToggle />

               {/* Mobile Menu Button */}
               <Button
                  variant="ghost"
                  size="sm"
                  className="md:hidden cursor-pointer"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
               >
                  {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
               </Button>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
               <div className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border md:hidden">
                  <nav className="container mx-auto px-4 py-4 flex flex-col space-y-4">
                     {navItems.map((item) => (
                        <button
                           key={item.label}
                           onClick={() => scrollToSection(item.href)}
                           className="text-left cursor-pointer text-muted-foreground hover:text-foreground transition-colors"
                        >
                           {item.label}
                        </button>
                     ))}
                  </nav>
               </div>
            )}
         </div>
      </header>
   );
}
