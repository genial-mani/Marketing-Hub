'use client';

import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { UserContext } from "@/Context/UserContext";
import axios from "axios";
import PromotionCard from "@/Components/PromotionCard";
import Loader from "@/Components/Loader";
import Morquee from "@/Components/Morquee";
import { Badge } from "@/Components/ui/badge";
import {
  IconSparkles,
  IconSearch,
  IconChartBar,
  IconTrendingUp,
  IconUsers,
  IconShieldCheck,
  IconArrowRight,
  IconEye,
  IconHeart,
  IconBrandYoutube,
  IconBrandInstagram,
  IconBrandX,
} from "@tabler/icons-react";

export default function HomePage() {
  const { currentUser } = useContext(UserContext) || {};
  const [promotions, setPromotions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '/api';

  useEffect(() => {
    const getPromotions = async () => {
      try {
        setIsLoading(true);
        const res = await axios.get(`${baseUrl}/promotions/`);
        const data = Array.isArray(res?.data) ? res.data : [];
        setPromotions(data.slice(0, 6));
        setIsLoading(false);
      } catch (error) {
        console.error(error);
        setIsLoading(false);
      }
    };
    getPromotions();
  }, [baseUrl]);

  const metrics = [
    { label: "Campaign Capital", value: "$14.8M+", change: "+28% MoM", icon: IconTrendingUp, color: "text-sunset-500" },
    { label: "Active Creators", value: "24,000+", change: "Verified", icon: IconUsers, color: "text-secondary" },
    { label: "Total Cross-Reach", value: "580M+", change: "+45M this week", icon: IconEye, color: "text-amber-400" },
    { label: "Escrow Reliability", value: "99.9%", change: "Audit passed", icon: IconShieldCheck, color: "text-emerald-400" },
  ];

  const features = [
    {
      step: "01",
      title: "Precision Matching",
      description: "Direct discovery between vetted DTC brands and top-tier creators tailored by niche affinity and audience demographics.",
      icon: IconSearch,
      accent: "from-sunset-500/20 to-sunset-500/5",
      border: "hover:border-sunset-500/50",
    },
    {
      step: "02",
      title: "Real-Time Telemetry",
      description: "Automated tracking for YouTube, Instagram, and X. Real-time impressions, engagement velocity, and verifiable ROI stats.",
      icon: IconChartBar,
      accent: "from-secondary/20 to-secondary/5",
      border: "hover:border-secondary/50",
    },
    {
      step: "03",
      title: "Zero-Friction Escrow",
      description: "Milestone-backed agreements and unified workspace chat to align on deliverables, approvals, and rapid payouts.",
      icon: IconShieldCheck,
      accent: "from-amber-500/20 to-amber-500/5",
      border: "hover:border-amber-500/50",
    },
  ];

  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 space-y-24">
      {/* Hero Section */}
      <section className="relative text-center space-y-7 pt-4">
        {/* Chip Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/70 bg-card/70 backdrop-blur-md shadow-sm"
        >
          <span className="flex h-2 w-2 rounded-full bg-sunset-500 animate-ping" />
          <span className="text-xs font-bold tracking-wide uppercase bg-gradient-to-r from-sunset-500 via-secondary to-accent bg-clip-text text-transparent">
            Midnight Onyx &bull; Creator OS 2.0
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground max-w-5xl mx-auto leading-[1.12]"
        >
          Where High-Growth Brands Meet{" "}
          <span className="bg-gradient-to-r from-sunset-500 via-sunset-400 to-secondary bg-clip-text text-transparent drop-shadow-sm">
            Top Creators
          </span>{" "}
          At Scale.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          Discover curated creators, deploy milestone campaigns, and monitor multi-channel metrics across YouTube, Instagram, and X in real-time.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3.5 pt-2"
        >
          <Link
            href="/influencers"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-sunset-500 to-sunset-600 hover:from-sunset-400 hover:to-sunset-500 text-white font-bold text-sm shadow-glow transition-all duration-300 hover:-translate-y-0.5"
          >
            <IconSparkles size={18} />
            Explore Influencers
          </Link>
          <Link
            href="/clients"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl border border-border bg-card/80 hover:bg-muted font-bold text-sm text-foreground backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
          >
            <IconSearch size={18} />
            Browse Brand Campaigns
          </Link>
        </motion.div>
      </section>

      {/* Linear Telemetry Strip (Horizontal Metric Rows, NOT Bento) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((item, idx) => (
          <div
            key={idx}
            className="group relative p-5 rounded-2xl border border-border/80 bg-card/80 backdrop-blur-md transition-all duration-300 hover:border-sunset-500/40 hover:-translate-y-1 shadow-sm"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {item.label}
              </span>
              <div className={`p-2 rounded-xl bg-muted/60 ${item.color}`}>
                <item.icon size={18} stroke={2} />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                {item.value}
              </span>
              <span className="text-xs font-medium text-emerald-400">
                {item.change}
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* Linear Process Architecture */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <Badge variant="sunset" className="px-3 py-1">
            Engineered For Scale
          </Badge>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Linear Workflow Architecture
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            From talent vetting to transparent attribution tracking in three seamless stages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className={`relative p-6 sm:p-7 rounded-2xl border border-border/80 bg-card/90 backdrop-blur-md transition-all duration-300 ${feat.border} hover:-translate-y-1.5 shadow-sm`}
            >
              <div className="flex items-center justify-between mb-5">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${feat.accent} border border-border/40 text-foreground`}>
                  <feat.icon size={22} stroke={2} className="text-sunset-500" />
                </div>
                <span className="text-xs font-mono font-bold px-2 py-1 rounded-md bg-muted text-muted-foreground">
                  {feat.step}
                </span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {feat.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Marquee Categories */}
      <section className="space-y-4">
        <div className="text-center">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Trusted By Top Verticals Across Web3, AI, FinTech, SaaS & Fashion
          </h3>
        </div>
        <Morquee />
      </section>

      {/* Recent Promotions Feed */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                Active Campaigns & Promotions
              </h2>
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Live collaboration agreements currently delivering multi-channel impressions.
            </p>
          </div>
          <Link
            href="/clients"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sunset-500 hover:text-sunset-400 transition-colors"
          >
            Explore All Brand Deals <IconArrowRight size={16} />
          </Link>
        </div>

        {isLoading ? (
          <div className="py-12 flex justify-center">
            <Loader />
          </div>
        ) : promotions.length > 0 ? (
          <div className="space-y-4">
            {promotions.map((promotion, index) => (
              <motion.div
                key={promotion._id || index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <PromotionCard promotion={promotion} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 rounded-2xl border border-dashed border-border/80 bg-card/40 p-8">
            <IconSparkles size={32} className="mx-auto text-muted-foreground mb-3" />
            <h3 className="text-base font-bold text-foreground">No live promotions active</h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-sm mx-auto">
              Be the first brand or creator to launch a collaborative promotion today.
            </p>
            <div className="mt-4">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sunset-500 text-white text-xs font-bold hover:bg-sunset-600 transition-colors"
              >
                Launch First Campaign
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
