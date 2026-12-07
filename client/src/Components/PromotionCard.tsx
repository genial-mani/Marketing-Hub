import React from "react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { SocialIcon, IconArrowUpRight, IconBuildingSkyscraper, IconSparkles } from "./Icons";

interface PromotionCardProps {
  promotion: {
    _id?: string;
    promotionName?: string;
    clientId?: {
      _id?: string;
      username?: string;
      profilePicture?: string;
      businessName?: string;
    };
    influencerId?: {
      _id?: string;
      username?: string;
      profilePicture?: string;
    };
    youtube?: {
      url?: string;
    };
    instagram?: {
      url?: string;
    };
    twitter?: {
      url?: string;
    };
  };
  color?: string;
}

const PromotionCard: React.FC<PromotionCardProps> = ({ promotion }) => {
  const hasYoutube = Boolean(promotion?.youtube?.url);
  const hasInsta = Boolean(promotion?.instagram?.url);
  const hasTwitter = Boolean(promotion?.twitter?.url);

  return (
    <div className="group relative rounded-2xl border border-border/80 bg-card/90 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-sunset-500/40 hover:shadow-glow">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Left: Collaboration Duo */}
        <div className="flex items-center gap-4">
          <div className="flex items-center -space-x-3">
            {/* Client Avatar */}
            <Link
              href={`/clients/${promotion?.clientId?._id || ''}`}
              className="relative transition-transform hover:scale-105 hover:z-20 group/c"
              title={`Client: ${promotion?.clientId?.businessName || promotion?.clientId?.username}`}
            >
              <Avatar className="h-12 w-12 border-2 border-background ring-2 ring-sunset-500/30">
                <AvatarImage src={promotion?.clientId?.profilePicture} />
                <AvatarFallback>
                  {(promotion?.clientId?.businessName || promotion?.clientId?.username || "C")[0]?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-sunset-500 text-[8px] font-bold text-white shadow-sm">
                C
              </span>
            </Link>

            {/* Influencer Avatar */}
            <Link
              href={`/influencers/${promotion?.influencerId?._id || ''}`}
              className="relative transition-transform hover:scale-105 hover:z-20 group/i"
              title={`Creator: @${promotion?.influencerId?.username}`}
            >
              <Avatar className="h-12 w-12 border-2 border-background ring-2 ring-secondary/40">
                <AvatarImage src={promotion?.influencerId?.profilePicture} />
                <AvatarFallback>
                  {(promotion?.influencerId?.username || "I")[0]?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-[8px] font-bold text-white shadow-sm">
                I
              </span>
            </Link>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-sunset-500 uppercase tracking-wider flex items-center gap-1">
                <IconBuildingSkyscraper size={13} />
                {promotion?.clientId?.businessName || "Verified Brand"}
              </span>
              <span className="text-muted-foreground text-xs">&bull;</span>
              <span className="text-xs text-muted-foreground font-medium">
                @{promotion?.influencerId?.username || "creator"}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-sunset-500 transition-colors line-clamp-1">
              {promotion?.promotionName || "Official Brand Campaign"}
            </h3>
          </div>
        </div>

        {/* Center / Right: Channel Badges & Live Links */}
        <div className="flex items-center flex-wrap gap-2.5 w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-muted/60 border border-border/50">
            {hasYoutube && (
              <a
                href={promotion.youtube?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg hover:bg-card transition-colors"
                title="View on YouTube"
              >
                <SocialIcon platform="youtube" size={18} />
              </a>
            )}
            {hasInsta && (
              <a
                href={promotion.instagram?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg hover:bg-card transition-colors"
                title="View on Instagram"
              >
                <SocialIcon platform="instagram" size={18} />
              </a>
            )}
            {hasTwitter && (
              <a
                href={promotion.twitter?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg hover:bg-card transition-colors"
                title="View on X / Twitter"
              >
                <SocialIcon platform="x" size={18} />
              </a>
            )}
            {!hasYoutube && !hasInsta && !hasTwitter && (
              <span className="text-xs text-muted-foreground px-2 py-0.5">
                Multi-channel active
              </span>
            )}
          </div>

          <Badge variant="sunset" className="gap-1 py-1 px-3">
            <IconSparkles size={12} />
            Live Campaign
          </Badge>

          <Link
            href={`/clients/${promotion?.clientId?._id || ''}`}
            className="p-2 rounded-xl border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
            title="Inspect Collaboration"
          >
            <IconArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PromotionCard;
