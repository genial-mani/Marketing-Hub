'use client';

import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { UserContext } from "../Context/UserContext";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import {
  SocialIcon,
  IconEye,
  IconHeart,
  IconMessageCircle,
  IconRepeat,
  IconEdit,
  IconTrash,
  IconChevronDown,
  IconChevronUp,
  IconExternalLink,
  IconBuildingSkyscraper,
} from "./Icons";

interface InfluencerPromotionCardProps {
  setPromotionId: (id: any) => void;
  setIsUpdating: (val: boolean) => void;
  isUpdated: boolean;
  setIsUpdated: (val: boolean | ((prev: boolean) => boolean)) => void;
  isUpdating: boolean;
  setSelectedClient: (client: any) => void;
  setFormData: (data: any) => void;
  setIsFormOpen: (val: boolean | ((prev: boolean) => boolean)) => void;
  toggleForm: () => void;
  isFormOpen: boolean;
  promotion: any;
  color?: string;
}

const InfluencerPromotionCard: React.FC<InfluencerPromotionCardProps> = ({
  setPromotionId,
  setIsUpdating,
  isUpdated,
  setIsUpdated,
  setSelectedClient,
  setFormData,
  setIsFormOpen,
  toggleForm,
  isFormOpen,
  promotion,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [ytId, setYtId] = useState<string | null>(null);
  const [tweetId, setTweetId] = useState<string | null>(null);
  const [youtubeMetrics, setYoutubeMetrics] = useState<any>(null);
  const [instaMetrics, setInstaMetrics] = useState<any>(null);
  const [xMetrics, setXMetrics] = useState<any>(null);
  const { currentUser } = useContext(UserContext) || {};

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '/api';

  const extractYouTubeId = (url: string) => {
    const regex = /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/|v\/|.+\?v=))([^/?&\s]+)/;
    const match = url?.match(regex);
    return match ? match[1] : null;
  };

  const extractTweetId = (url: string) => {
    const regex = /status\/(\d+)/;
    const match = url?.match(regex);
    return match ? match[1] : null;
  };

  useEffect(() => {
    const fetchYoutubeMetrics = async () => {
      try {
        if (promotion?.youtube?.url) {
          setYtId(extractYouTubeId(promotion.youtube.url));
        }

        const apiKey = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY || process.env.REACT_APP_YOUTUBE_API_KEY;
        if (!ytId || !apiKey) return;

        const response = await axios.get(
          `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${ytId}&key=${apiKey}`
        );

        const data = response?.data;
        if (data?.items && data.items.length > 0) {
          const videoDetails = data.items[0];
          setYoutubeMetrics({
            title: videoDetails?.snippet?.title,
            views: videoDetails?.statistics?.viewCount,
            likes: videoDetails?.statistics?.likeCount,
            comments: videoDetails?.statistics?.commentCount,
          });
        }
      } catch (error) {
        console.error("Error fetching video details:", error);
      }
    };

    fetchYoutubeMetrics();
  }, [promotion, ytId]);

  useEffect(() => {
    const fetchTwitterMetrics = async () => {
      try {
        if (promotion?.twitter?.url) {
          setTweetId(extractTweetId(promotion.twitter.url));
        }
        if (!tweetId) return;

        const rapidKey = process.env.NEXT_PUBLIC_RAPIDAPI_KEY || "f7b8c44101msh5d86a881d5d182dp17f220jsnd07eb91c13b0";
        const options = {
          method: "GET",
          url: `https://x66.p.rapidapi.com/tweet/${tweetId}`,
          headers: {
            "x-rapidapi-key": rapidKey,
            "x-rapidapi-host": "x66.p.rapidapi.com",
          },
        };
        const { data } = await axios.request(options);
        const result =
          data?.threaded_conversation_with_injections?.[0]?.entries?.[0]
            ?.content?.itemContent?.tweet_results?.result;
        setXMetrics(result);
      } catch (error) {
        console.error("Error tweet details:", error);
      }
    };

    if (promotion) {
      fetchTwitterMetrics();
    }
  }, [promotion, tweetId]);

  useEffect(() => {
    const fetchInstaMetrics = async () => {
      if (!promotion?.instagram?.url) return;
      const rapidKey = process.env.NEXT_PUBLIC_RAPIDAPI_KEY || "6eb87c7225mshc63cb1876dcd3cfp1a0485jsnff1e44c3b371";
      const options = {
        method: 'GET',
        url: 'https://instagram-statistics-api.p.rapidapi.com/posts/one',
        params: { postUrl: `${promotion?.instagram?.url}` },
        headers: {
          'x-rapidapi-key': rapidKey,
          'x-rapidapi-host': 'instagram-statistics-api.p.rapidapi.com'
        }
      };
      try {
        const response = await axios.request(options);
        if (response?.data && response.data?.data) {
          setInstaMetrics({
            views: response.data.data.views,
            likes: response.data.data.likes,
            comments: response.data.data.comments,
          });
        }
      } catch (error: any) {
        console.error("Error fetching Instagram metrics:", error);
        if (error?.response?.status === 429) {
          setInstaMetrics("Rate limit reached");
        }
      }
    };

    fetchInstaMetrics();
  }, [promotion]);

  function formatNumber(num: any) {
    if (!num) return "-";
    const n = Number(num);
    if (isNaN(n)) return num;
    if (n >= 1e9) return (n / 1e9).toFixed(1) + "B";
    if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
    if (n >= 1e3) return (n / 1e3).toFixed(1) + "k";
    return n.toLocaleString();
  }

  const deletePromotion = async () => {
    if (!confirm("Are you sure you want to delete this promotion?")) return;
    try {
      const response = await axios.delete(
        `${baseUrl}/promotions/${promotion?._id}`,
        {
          headers: { Authorization: `Bearer ${currentUser?.token}` },
        }
      );
      setIsUpdated((prev: boolean) => !prev);
      alert(response?.data?.message || "Promotion deleted");
    } catch (error) {
      console.log("error deleting promotion.", error);
    }
  };

  const hasYt = Boolean(promotion?.youtube?.url);
  const hasIg = Boolean(promotion?.instagram?.url);
  const hasX = Boolean(promotion?.twitter?.url);

  return (
    <div className="rounded-2xl border border-border/80 bg-card/90 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-sunset-500/30 overflow-hidden">
      {/* Header Row */}
      <div className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <Link href={`/clients/${promotion?.clientId?._id || ''}`}>
            <Avatar className="h-12 w-12 border border-border hover:ring-2 hover:ring-sunset-500/50 transition-all">
              <AvatarImage src={promotion?.clientId?.profilePicture} />
              <AvatarFallback>
                {(promotion?.clientId?.businessName || promotion?.clientId?.username || "C")[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </Link>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-sunset-500 uppercase tracking-wider flex items-center gap-1">
              <IconBuildingSkyscraper size={13} />
              {promotion?.clientId?.businessName || `@${promotion?.clientId?.username || 'Client'}`}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-foreground">
              {promotion?.promotionName}
            </h3>
          </div>
        </div>

        {/* Center / Actions */}
        <div className="flex items-center gap-2 self-end md:self-auto flex-wrap">
          {/* Active channels indicator */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-muted/60 border border-border/50">
            {hasYt && <SocialIcon platform="youtube" size={17} />}
            {hasIg && <SocialIcon platform="instagram" size={17} />}
            {hasX && <SocialIcon platform="x" size={17} />}
          </div>

          <button
            type="button"
            onClick={() => {
              setIsFormOpen(!isFormOpen);
              toggleForm();
              setFormData(promotion);
              setSelectedClient(promotion?.clientId);
              setIsUpdating(true);
              setPromotionId(promotion?._id);
            }}
            className="p-2 rounded-xl border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
            title="Edit Campaign"
          >
            <IconEdit size={16} />
          </button>

          <button
            type="button"
            onClick={deletePromotion}
            className="p-2 rounded-xl border border-destructive/20 bg-destructive/10 hover:bg-destructive/20 text-destructive transition-all"
            title="Delete Campaign"
          >
            <IconTrash size={16} />
          </button>

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground transition-all ml-1"
          >
            <span>{isExpanded ? "Hide" : "Stats"}</span>
            {isExpanded ? <IconChevronUp size={14} /> : <IconChevronDown size={14} />}
          </button>
        </div>
      </div>

      {/* Expanded Telemetry Tray */}
      {isExpanded && (
        <div className="px-5 pb-5 pt-2 border-t border-border/60 bg-muted/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3">
            {/* YouTube */}
            <div className={`p-4 rounded-xl border ${hasYt ? 'border-red-500/30 bg-red-500/5' : 'border-border/40 bg-card/40 opacity-50'} flex flex-col justify-between`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <SocialIcon platform="youtube" size={18} />
                  <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                    YouTube {promotion?.youtube?.postType ? `(${promotion.youtube.postType})` : ""}
                  </span>
                </div>
                {hasYt && (
                  <a
                    href={promotion.youtube.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-red-400 transition-colors"
                  >
                    <IconExternalLink size={15} />
                  </a>
                )}
              </div>
              {hasYt ? (
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="flex items-center gap-1.5"><IconEye size={14} /> Views</span>
                    <span className="font-bold text-foreground">{formatNumber(youtubeMetrics?.views)}</span>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="flex items-center gap-1.5"><IconHeart size={14} /> Likes</span>
                    <span className="font-bold text-foreground">{formatNumber(youtubeMetrics?.likes)}</span>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="flex items-center gap-1.5"><IconMessageCircle size={14} /> Comments</span>
                    <span className="font-bold text-foreground">{formatNumber(youtubeMetrics?.comments)}</span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground italic">Channel not enabled</p>
              )}
            </div>

            {/* Instagram */}
            <div className={`p-4 rounded-xl border ${hasIg ? 'border-pink-500/30 bg-pink-500/5' : 'border-border/40 bg-card/40 opacity-50'} flex flex-col justify-between`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <SocialIcon platform="instagram" size={18} />
                  <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Instagram {promotion?.instagram?.postType ? `(${promotion.instagram.postType})` : ""}
                  </span>
                </div>
                {hasIg && (
                  <a
                    href={promotion.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-pink-400 transition-colors"
                  >
                    <IconExternalLink size={15} />
                  </a>
                )}
              </div>
              {hasIg ? (
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="flex items-center gap-1.5"><IconEye size={14} /> Views</span>
                    <span className="font-bold text-foreground">{formatNumber(instaMetrics?.views)}</span>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="flex items-center gap-1.5"><IconHeart size={14} /> Likes</span>
                    <span className="font-bold text-foreground">{formatNumber(instaMetrics?.likes)}</span>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="flex items-center gap-1.5"><IconMessageCircle size={14} /> Comments</span>
                    <span className="font-bold text-foreground">{formatNumber(instaMetrics?.comments)}</span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground italic">Channel not enabled</p>
              )}
            </div>

            {/* X / Twitter */}
            <div className={`p-4 rounded-xl border ${hasX ? 'border-sky-500/30 bg-sky-500/5' : 'border-border/40 bg-card/40 opacity-50'} flex flex-col justify-between`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <SocialIcon platform="x" size={18} />
                  <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                    X / Twitter {promotion?.twitter?.postType ? `(${promotion.twitter.postType})` : ""}
                  </span>
                </div>
                {hasX && (
                  <a
                    href={promotion.twitter.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-sky-400 transition-colors"
                  >
                    <IconExternalLink size={15} />
                  </a>
                )}
              </div>
              {hasX ? (
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="flex items-center gap-1.5"><IconEye size={14} /> Views</span>
                    <span className="font-bold text-foreground">{formatNumber(xMetrics?.views?.count)}</span>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="flex items-center gap-1.5"><IconHeart size={14} /> Likes</span>
                    <span className="font-bold text-foreground">{formatNumber(xMetrics?.legacy?.favorite_count)}</span>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="flex items-center gap-1.5"><IconRepeat size={14} /> Retweets</span>
                    <span className="font-bold text-foreground">{formatNumber(xMetrics?.legacy?.retweet_count)}</span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground italic">Channel not enabled</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InfluencerPromotionCard;
