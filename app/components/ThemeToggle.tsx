"use client";

import { Button } from "./ui/button";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { motion } from "framer-motion";

export function ThemeToggle() {
   const { theme, toggleTheme } = useTheme();

   return (
      <Button
         variant="ghost"
         size="sm"
         onClick={toggleTheme}
         className="relative p-2 hover:bg-accent/50 transition-colors cursor-pointer"
         aria-label="Toggle theme"
      >
         <motion.div
            initial={false}
            animate={{
               scale: theme === "light" ? 1 : 0,
               rotate: theme === "light" ? 0 : 90,
            }}
            transition={{
               duration: 0.3,
               ease: "easeInOut",
            }}
            className="absolute inset-0 flex items-center justify-center"
         >
            <Sun size={18} />
         </motion.div>

         <motion.div
            initial={false}
            animate={{
               scale: theme === "dark" ? 1 : 0,
               rotate: theme === "dark" ? 0 : -90,
            }}
            transition={{
               duration: 0.3,
               ease: "easeInOut",
            }}
            className="absolute inset-0 flex items-center justify-center"
         >
            <Moon size={18} />
         </motion.div>

         {/* Invisible spacer to maintain button size */}
         <div className="w-[18px] h-[18px] opacity-0">
            <Sun size={18} />
         </div>
      </Button>
   );
}
