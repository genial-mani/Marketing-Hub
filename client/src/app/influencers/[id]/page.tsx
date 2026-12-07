'use client';

import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { UserContext } from "@/Context/UserContext";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Loader from "@/Components/Loader";
import ReviewCard from "@/Components/ReviewCardCompo";
import ToastMsg from "@/Components/ToastMsg";
import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";
import { Badge } from "@/Components/ui/badge";
import {
  IconMessageDots,
  IconEdit,
  IconStarFilled,
  IconStar,
  SocialIcon,
  IconArrowLeft,
  IconSparkles,
  IconMail,
} from "@/Components/Icons";

export default function InfluencerProfilePage() {
  const [influencer, setInfluencer] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const { currentUser } = useContext(UserContext) || {};
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '/api';

  useEffect(() => {
    const fetchInfluencer = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(`${baseUrl}/influencers/${id}`);
        setInfluencer(response?.data);
        setReviews(response?.data?.reviews || []);
        setIsLoading(false);
      } catch (err) {
        setIsLoading(false);
        console.error(err);
      }
    };
    if (id) {
      fetchInfluencer();
    }
  }, [id, baseUrl]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setNewReview({ ...newReview, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.rating) {
      setError("Please select a rating.");
      return;
    }
    setError("");
    setMsg("");
    try {
      const response = await axios.post(
        `${baseUrl}/influencers/${id}/reviews`,
        newReview,
        {
          headers: { Authorization: `Bearer ${currentUser?.token}` },
        }
      );
      setReviews(response?.data?.reviews || []);
      setNewReview({ rating: 5, comment: "" });
      setMsg("Review submitted successfully.");
    } catch (err) {
      console.error(err);
      setError("Failed to submit review.");
    }
  };

  const startChat = async () => {
    if (!currentUser?.id) {
      router.push("/login");
      return;
    }
    try {
      await axios.post(
        `${baseUrl}/chat`,
        { senderId: currentUser?.id, receiverId: id },
        { headers: { Authorization: `Bearer ${currentUser?.token}` } }
      );
      router.push('/chat');
    } catch (err) {
      console.error("error starting chat", err);
      router.push('/chat');
    }
  };

  const avgRating = (revs: any[]) => {
    if (!revs || revs.length === 0) return "0.0";
    const sum = revs.reduce((acc, r) => acc + (Number(r.rating) || 0), 0);
    return (sum / revs.length).toFixed(1);
  };

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  const isOwner = currentUser?.id === id;
  const isClient = currentUser?.role === "Client";
  const displayReviews = showAllReviews ? reviews : reviews.slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back button */}
      <Link
        href="/influencers"
        className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
      >
        <IconArrowLeft size={16} /> Back to Creator Network
      </Link>

      {/* Main Profile Header Card */}
      <div className="relative rounded-3xl border border-border/80 bg-card/90 p-6 sm:p-8 shadow-sm backdrop-blur-md">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-border/50">
          <div className="flex items-center gap-5">
            <Avatar className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl border-2 border-border shadow-lg">
              <AvatarImage src={influencer?.profilePicture} />
              <AvatarFallback className="text-2xl font-extrabold">
                {(influencer?.name || influencer?.username || "I")[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  {influencer?.name || influencer?.username}
                </h1>
                <Badge variant="sunset" className="gap-1">
                  <IconSparkles size={12} /> Verified Creator
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground font-medium">
                @{influencer?.username}
              </p>
              <div className="flex items-center gap-1.5 pt-1">
                <div className="flex items-center text-amber-400">
                  <IconStarFilled size={15} />
                </div>
                <span className="text-xs font-bold text-foreground">
                  {avgRating(reviews)}/5.0
                </span>
                <span className="text-xs text-muted-foreground">
                  ({reviews.length} client evaluations)
                </span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            {!isOwner && (
              <button
                type="button"
                onClick={startChat}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sunset-500 to-sunset-600 hover:from-sunset-400 text-white font-bold text-sm shadow-glow transition-all"
              >
                <IconMessageDots size={18} />
                Collaborate Now
              </button>
            )}

            {isOwner && (
              <Link
                href={`/influencers/${id}/edit`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-card hover:bg-muted font-bold text-sm text-foreground transition-all"
              >
                <IconEdit size={16} />
                Edit Profile
              </Link>
            )}
          </div>
        </div>

        {/* Bio & Social Media Channels */}
        <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Creator Editorial & Niche Focus
            </h3>
            <p className="text-sm text-foreground leading-relaxed italic">
              {influencer?.bio ? `"${influencer.bio}"` : "No public bio provided."}
            </p>

            {/* Niche tags */}
            {influencer?.categories && influencer.categories.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {influencer.categories.map((c: string) => (
                  <Badge key={c} variant="outline" className="border-border">
                    {c}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Social Links Panel */}
          <div className="p-4 rounded-2xl bg-muted/30 border border-border/50 space-y-3">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Connected Platforms
            </h3>
            <div className="space-y-2 text-xs">
              {influencer?.socialMediaLinks?.youtube ? (
                <a
                  href={influencer.socialMediaLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2 rounded-xl bg-card border border-border/60 hover:border-red-500/40 transition-colors"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <SocialIcon platform="youtube" size={16} /> YouTube
                  </span>
                  <span className="text-muted-foreground">View &rarr;</span>
                </a>
              ) : null}

              {influencer?.socialMediaLinks?.instagram ? (
                <a
                  href={influencer.socialMediaLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2 rounded-xl bg-card border border-border/60 hover:border-pink-500/40 transition-colors"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <SocialIcon platform="instagram" size={16} /> Instagram
                  </span>
                  <span className="text-muted-foreground">View &rarr;</span>
                </a>
              ) : null}

              {influencer?.socialMediaLinks?.twitter ? (
                <a
                  href={influencer.socialMediaLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2 rounded-xl bg-card border border-border/60 hover:border-sky-500/40 transition-colors"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <SocialIcon platform="x" size={16} /> X / Twitter
                  </span>
                  <span className="text-muted-foreground">View &rarr;</span>
                </a>
              ) : null}

              {!influencer?.socialMediaLinks?.youtube &&
               !influencer?.socialMediaLinks?.instagram &&
               !influencer?.socialMediaLinks?.twitter && (
                <p className="text-xs text-muted-foreground italic">No public social handles listed.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-border/60 pb-4">
          <h2 className="text-xl font-bold text-foreground">
            Verified Partner Reviews ({reviews.length})
          </h2>
        </div>

        {/* Submit Review (for Clients) */}
        {isClient && (
          <form
            onSubmit={handleSubmit}
            className="p-6 rounded-2xl border border-border/80 bg-card/90 space-y-4 shadow-sm backdrop-blur-md"
          >
            <h3 className="text-sm font-bold text-foreground">
              Leave a Performance Review
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Rating:</span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewReview({ ...newReview, rating: star })}
                    className="p-1 text-amber-400 hover:scale-110 transition-transform"
                  >
                    {star <= newReview.rating ? (
                      <IconStarFilled size={20} />
                    ) : (
                      <IconStar size={20} className="text-muted-foreground/40" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              name="comment"
              rows={3}
              value={newReview.comment}
              onChange={handleInputChange}
              placeholder="Detail campaign results, communication speed, audience conversion..."
              className="w-full rounded-xl border border-border bg-background/80 p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sunset-500/50"
              required
            />

            {error && <p className="text-xs font-semibold text-destructive">{error}</p>}
            {msg && <ToastMsg text={msg} />}

            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-sunset-500 hover:bg-sunset-600 text-white text-xs font-bold transition-all"
            >
              Post Client Review
            </button>
          </form>
        )}

        {/* Reviews List */}
        {displayReviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {displayReviews.map((rev) => (
              <ReviewCard key={rev._id} review={rev} />
            ))}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground italic">No partner reviews published yet.</p>
        )}

        {reviews.length > 3 && (
          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setShowAllReviews(!showAllReviews)}
              className="px-5 py-2 rounded-xl border border-border bg-card hover:bg-muted text-xs font-bold text-foreground transition-all"
            >
              {showAllReviews ? "Show Fewer Reviews" : `View All ${reviews.length} Reviews`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
