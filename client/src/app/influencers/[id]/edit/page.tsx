'use client';

import React, { useEffect, useState, useContext } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";
import uploadImageToCloudinary from "@/CloudServices/cloudinaryServices";
import { UserContext } from "@/Context/UserContext";
import { categories as categoriesList } from "@/Components/Categories";
import Loader from "@/Components/Loader";
import ToastMsg from "@/Components/ToastMsg";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";
import { Input } from "@/Components/ui/input";
import { Badge } from "@/Components/ui/badge";
import {
  IconArrowLeft,
  IconUpload,
  IconUser,
  IconBrandYoutube,
  IconBrandInstagram,
  IconBrandX,
  IconCheck,
  IconPlus,
  IconX,
} from "@/Components/Icons";

export default function UpdateInfluencerPage() {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();
  const { currentUser } = useContext(UserContext) || {};

  const [influencer, setInfluencer] = useState({
    username: "",
    email: "",
    name: "",
    bio: "",
    profilePicture: "",
    socialMediaLinks: {
      youtube: "",
      instagram: "",
      twitter: "",
    },
    categories: [] as string[],
  });
  const [message, setMessage] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '/api';

  useEffect(() => {
    if (currentUser && currentUser.id !== id) {
      router.push("/");
    }
  }, [currentUser, id, router]);

  useEffect(() => {
    const fetchInfluencer = async () => {
      try {
        if (!id) return;
        setIsLoading(true);
        const response = await axios.get(`${baseUrl}/influencers/${id}`);
        if (response.data) {
          setInfluencer((prev) => ({
            ...prev,
            ...response.data,
            profilePicture: response.data.profilePicture?.includes('/assets/') ? '' : (response.data.profilePicture || ""),
            socialMediaLinks: {
              ...prev.socialMediaLinks,
              ...(response.data.socialMediaLinks || {}),
            },
          }));
          setSelectedCategories(response.data.categories || []);
        }
        setIsLoading(false);
      } catch (err) {
        setIsLoading(false);
        console.error(err);
      }
    };
    fetchInfluencer();
  }, [id, baseUrl]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    if (["youtube", "instagram", "twitter"].includes(name)) {
      setInfluencer((prev) => ({
        ...prev,
        socialMediaLinks: {
          ...prev.socialMediaLinks,
          [name]: value,
        },
      }));
    } else {
      setInfluencer((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        setMessage('');
        setIsLoading(true);
        const imageUrl = await uploadImageToCloudinary(file);
        setInfluencer((prev) => ({ ...prev, [e.target.name]: imageUrl }));
        setIsLoading(false);
        setMessage("Avatar uploaded! Save profile to persist.");
      } catch (error) {
        console.error("Error uploading image:", error);
        setIsLoading(false);
      }
    }
  };

  const toggleCategory = (cat: string) => {
    let updated;
    if (selectedCategories.includes(cat)) {
      updated = selectedCategories.filter((c) => c !== cat);
    } else {
      updated = [...selectedCategories, cat];
    }
    setSelectedCategories(updated);
    setInfluencer((prev) => ({ ...prev, categories: updated }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setMessage('');
      await axios.patch(
        `${baseUrl}/influencers/${id}`,
        { ...influencer, categories: selectedCategories },
        {
          headers: { Authorization: `Bearer ${currentUser?.token}` },
        }
      );
      setMessage("Creator profile updated successfully.");
    } catch (err) {
      console.error(err);
      setMessage("Failed to update profile.");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Link
        href={`/influencers/${id}`}
        className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
      >
        <IconArrowLeft size={16} /> Cancel & Return to Profile
      </Link>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Avatar and Identity */}
        <div className="rounded-3xl border border-border/80 bg-card/90 p-6 sm:p-8 shadow-sm backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <Avatar className="h-24 w-24 rounded-2xl border-2 border-border shadow-md">
              <AvatarImage src={influencer.profilePicture} />
              <AvatarFallback className="text-2xl font-bold">
                {(influencer.name || influencer.username || "I")[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="space-y-2">
              <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground transition-all">
                <IconUpload size={14} />
                Change Profile Image
                <input
                  type="file"
                  name="profilePicture"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              <p className="text-xs text-muted-foreground">
                PNG, JPG or WebP up to 5MB
              </p>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sunset-500 to-sunset-600 hover:from-sunset-400 text-white font-bold text-sm shadow-glow transition-all"
          >
            <IconCheck size={18} />
            Save Profile
          </button>
        </div>

        {/* Basic Details */}
        <div className="rounded-2xl border border-border/80 bg-card/90 p-6 sm:p-8 space-y-6 backdrop-blur-md">
          <h2 className="text-base font-bold text-foreground">
            Basic Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Full Display Name
              </label>
              <Input
                name="name"
                value={influencer.name}
                onChange={handleChange}
                placeholder="e.g. Maya Chen"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Contact Email
              </label>
              <Input
                type="email"
                name="email"
                value={influencer.email}
                onChange={handleChange}
                placeholder="maya@creator.com"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Creator Editorial Bio
            </label>
            <textarea
              name="bio"
              rows={3}
              value={influencer.bio}
              onChange={handleChange}
              placeholder="Highlight your content niche, audience demographics, notable brand deals..."
              className="w-full rounded-xl border border-border bg-background/80 p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sunset-500/50"
            />
          </div>
        </div>

        {/* Social Media Links */}
        <div className="rounded-2xl border border-border/80 bg-card/90 p-6 sm:p-8 space-y-6 backdrop-blur-md">
          <h2 className="text-base font-bold text-foreground">
            Social Media Channels
          </h2>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                <IconBrandYoutube size={16} className="text-red-500" />
                YouTube Channel URL
              </label>
              <Input
                name="youtube"
                value={influencer.socialMediaLinks.youtube}
                onChange={handleChange}
                placeholder="https://youtube.com/@channel"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                <IconBrandInstagram size={16} className="text-pink-500" />
                Instagram Profile URL
              </label>
              <Input
                name="instagram"
                value={influencer.socialMediaLinks.instagram}
                onChange={handleChange}
                placeholder="https://instagram.com/username"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                <IconBrandX size={16} />
                X / Twitter Profile URL
              </label>
              <Input
                name="twitter"
                value={influencer.socialMediaLinks.twitter}
                onChange={handleChange}
                placeholder="https://x.com/username"
              />
            </div>
          </div>
        </div>

        {/* Niche Categories */}
        <div className="rounded-2xl border border-border/80 bg-card/90 p-6 sm:p-8 space-y-4 backdrop-blur-md">
          <h2 className="text-base font-bold text-foreground">
            Content Verticals & Niches
          </h2>
          <p className="text-xs text-muted-foreground">
            Select the industries that best match your audience:
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {categoriesList.map((cat) => {
              const isSelected = selectedCategories.includes(cat);
              return (
                <button
                  type="button"
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    isSelected
                      ? "bg-sunset-500 text-white shadow-glow"
                      : "bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/70"
                  }`}
                >
                  {cat}
                  {isSelected ? <IconX size={12} /> : <IconPlus size={12} />}
                </button>
              );
            })}
          </div>
        </div>
      </form>

      {message && <ToastMsg text={message} />}
    </div>
  );
}
