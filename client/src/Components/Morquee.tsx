'use client';

import React from "react";
import { motion } from "framer-motion";
import { categories } from "./Categories";
import { IconSparkles } from "@tabler/icons-react";

const Morquee: React.FC = () => {
  const reversedCategories = [...categories].reverse();

  return (
    <div className="w-full flex flex-col gap-4 py-8 items-center justify-center overflow-hidden">
      {/* Row 1 */}
      <div className="w-full flex overflow-hidden mask-gradient-x select-none">
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="flex flex-shrink-0 gap-3 items-center"
        >
          {[...categories, ...categories].map((category, index) => (
            <div
              key={index}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border/80 bg-card/80 text-foreground/90 text-xs sm:text-sm font-semibold backdrop-blur-md shadow-sm transition-all hover:border-sunset-500/50 hover:text-sunset-500 hover:scale-105"
            >
              <IconSparkles size={14} className="text-sunset-500" />
              {category}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Row 2 */}
      <div className="w-full flex overflow-hidden select-none">
        <motion.div
          initial={{ x: "-50%" }}
          animate={{ x: 0 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex flex-shrink-0 gap-3 items-center"
        >
          {[...reversedCategories, ...reversedCategories].map((category, index) => (
            <div
              key={index}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border/70 bg-card/70 text-foreground/80 text-xs sm:text-sm font-semibold backdrop-blur-md transition-all hover:border-secondary/50 hover:text-secondary hover:scale-105"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              {category}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Morquee;
