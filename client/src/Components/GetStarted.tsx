'use client';

import React from "react";
import Link from "next/link";
import { IconSparkles, IconArrowRight } from "@tabler/icons-react";

const GetStarted: React.FC = () => {
  return (
    <div className="flex items-center justify-center pt-4">
      <Link
        href="/signup"
        className="group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-sunset-500 via-sunset-600 to-secondary text-white font-bold text-base shadow-glow hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
      >
        <IconSparkles size={18} className="animate-pulse" />
        <span>Get Started as Creator or Brand</span>
        <IconArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
};

export default GetStarted;
