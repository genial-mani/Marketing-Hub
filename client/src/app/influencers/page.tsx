'use client';

import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import Link from "next/link";
import Loader from "@/Components/Loader";
import { categories } from "@/Components/Categories";
import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";
import { Badge } from "@/Components/ui/badge";
import { Input } from "@/Components/ui/input";
import {
  IconSearch,
  IconStarFilled,
  SocialIcon,
  IconArrowUpRight,
  IconUsers,
  IconSparkles,
  IconX,
} from "@/Components/Icons";

export default function InfluencersPage() {
  const [influencers, setInfluencers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '/api';

  useEffect(() => {
    const fetchInfluencers = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(`${baseUrl}/influencers`);
        const data = Array.isArray(response?.data) ? response.data : [];
        setInfluencers(data);
        setIsLoading(false);
      } catch (error) {
        setIsLoading(false);
        console.error(error);
      }
    };
    fetchInfluencers();
  }, [baseUrl]);

  const toggleCategory = (cat: string) => {
    if (selectedCats.includes(cat)) {
      setSelectedCats(selectedCats.filter((c) => c !== cat));
    } else {
      setSelectedCats([...selectedCats, cat]);
    }
  };

  const avgRating = (reviews: any[]) => {
    if (!reviews || reviews.length === 0) return "0.0";
    const sum = reviews.reduce((acc, r) => acc + (Number(r.rating) || 0), 0);
    return (sum / reviews.length).toFixed(1);
  };

  const filteredInfluencers = useMemo(() => {
    return influencers.filter((influencer) => {
      // Category filter
      if (selectedCats.length > 0) {
        const infCats = influencer?.categories || [];
        const hasMatch = selectedCats.some((c) => infCats.includes(c));
        if (!hasMatch) return false;
      }
      // Search filter
      if (searchTerm) {
        const q = searchTerm.toLowerCase();
        const matchesName = influencer?.name?.toLowerCase().includes(q);
        const matchesUser = influencer?.username?.toLowerCase().includes(q);
        const matchesBio = influencer?.bio?.toLowerCase().includes(q);
        const matchesCats = influencer?.categories?.some((c: string) => c.toLowerCase().includes(q));
        if (!matchesName && !matchesUser && !matchesBio && !matchesCats) return false;
      }
      return true;
    });
  }, [influencers, selectedCats, searchTerm]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/60 pb-6">
        <div className="space-y-1">
          <Badge variant="sunset" className="mb-1">
            Creator Discovery Network
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Discover Verified Creators
          </h1>
          <p className="text-sm text-muted-foreground">
            Filter high-engagement creators across YouTube, Instagram, and X by niche and audience reach.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <IconSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground size-4.5" />
          <Input
            placeholder="Search by creator name or niche..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-11 bg-card/90"
          />
        </div>
      </div>

      {/* Category Pills (Horizontal scrollable telemetry strip) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-semibold uppercase tracking-wider">Filter By Niche Category</span>
          {selectedCats.length > 0 && (
            <button
              onClick={() => setSelectedCats([])}
              className="text-sunset-500 hover:underline font-semibold"
            >
              Clear filters ({selectedCats.length})
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          {categories.slice(0, 14).map((cat) => {
            const isSelected = selectedCats.includes(cat);
            return (
              <button
                key={cat}
                type="button"
                onClick={() => toggleCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-sunset-500 text-white shadow-glow border border-sunset-500"
                    : "bg-card/80 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/70"
                }`}
              >
                <span>{cat}</span>
                {isSelected && <IconX size={12} />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Directory Grid */}
      {isLoading ? (
        <div className="py-24 flex justify-center">
          <Loader />
        </div>
      ) : filteredInfluencers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInfluencers.map((influencer, index) => {
            const rating = avgRating(influencer?.reviews);
            const reviewCount = influencer?.reviews?.length || 0;
            const hasYt = Boolean(influencer?.socialMediaLinks?.youtube);
            const hasIg = Boolean(influencer?.socialMediaLinks?.instagram);
            const hasX = Boolean(influencer?.socialMediaLinks?.twitter);

            return (
              <Link
                href={`/influencers/${influencer._id}`}
                key={influencer._id || index}
                className="group relative flex flex-col justify-between rounded-2xl border border-border/80 bg-card/90 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-sunset-500/40 hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="space-y-4">
                  {/* Top: Avatar, Names, Rating */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-14 w-14 rounded-2xl border-2 border-border group-hover:ring-2 group-hover:ring-sunset-500/40 transition-all">
                        <AvatarImage src={influencer?.profilePicture} />
                        <AvatarFallback className="text-lg font-bold">
                          {(influencer?.name || influencer?.username || "I")[0]?.toUpperCase()}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex flex-col">
                        <h3 className="text-base font-bold text-foreground group-hover:text-sunset-500 transition-colors line-clamp-1">
                          {influencer?.name || influencer?.username}
                        </h3>
                        <p className="text-xs text-muted-foreground font-medium">
                          @{influencer?.username}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold">
                      <IconStarFilled size={12} />
                      <span>{rating}</span>
                      <span className="text-[10px] text-muted-foreground font-normal">({reviewCount})</span>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 italic">
                    {influencer?.bio ? `"${influencer.bio}"` : "No public bio provided."}
                  </p>

                  {/* Category tags */}
                  {influencer?.categories && influencer.categories.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {influencer.categories.slice(0, 3).map((c: string, idx: number) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-muted/70 text-muted-foreground border border-border/50"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom: Channels & CTA */}
                <div className="pt-4 mt-4 border-t border-border/50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`p-1 rounded-md ${hasYt ? 'text-red-500' : 'text-muted-foreground/30'}`}>
                      <SocialIcon platform="youtube" size={17} />
                    </div>
                    <div className={`p-1 rounded-md ${hasIg ? 'text-pink-500' : 'text-muted-foreground/30'}`}>
                      <SocialIcon platform="instagram" size={17} />
                    </div>
                    <div className={`p-1 rounded-md ${hasX ? 'text-foreground' : 'text-muted-foreground/30'}`}>
                      <SocialIcon platform="x" size={17} />
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-sunset-500 group-hover:text-sunset-400">
                    View Portfolio <IconArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 rounded-2xl border border-dashed border-border/80 bg-card/40 p-8">
          <IconUsers size={36} className="mx-auto text-muted-foreground mb-3" />
          <h3 className="text-lg font-bold text-foreground">No creators found</h3>
          <p className="text-xs text-muted-foreground mt-1">
            Try adjusting your search criteria or removing category filters.
          </p>
        </div>
      )}
    </div>
  );
}
