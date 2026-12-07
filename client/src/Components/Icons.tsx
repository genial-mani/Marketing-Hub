import React from "react";
import {
  IconBrandYoutube,
  IconBrandInstagram,
  IconBrandX,
  IconEye,
  IconHeart,
  IconMessageCircle,
  IconMessageDots,
  IconRepeat,
  IconBookmark,
  IconStarFilled,
  IconStar,
  IconTrendingUp,
  IconCurrencyDollar,
  IconFlame,
  IconSparkles,
  IconUsers,
  IconBuildingSkyscraper,
  IconExternalLink,
  IconCheck,
  IconAlertCircle,
  IconChartBar,
  IconSearch,
  IconEdit,
  IconTrash,
  IconArrowUpRight,
  IconArrowRight,
  IconArrowLeft,
  IconChevronRight,
  IconChevronDown,
  IconChevronUp,
  IconSend,
  IconFilter,
  IconShare,
  IconCopy,
  IconUpload,
  IconShieldCheck,
  IconShieldLock,
  IconMail,
  IconPhone,
  IconBriefcase,
  IconPlus,
  IconX,
  IconDashboard,
  IconUser,
} from "@tabler/icons-react";

export {
  IconBrandYoutube,
  IconBrandInstagram,
  IconBrandX,
  IconEye,
  IconHeart,
  IconMessageCircle,
  IconMessageDots,
  IconRepeat,
  IconBookmark,
  IconStarFilled,
  IconStar,
  IconTrendingUp,
  IconCurrencyDollar,
  IconFlame,
  IconSparkles,
  IconUsers,
  IconBuildingSkyscraper,
  IconExternalLink,
  IconCheck,
  IconAlertCircle,
  IconChartBar,
  IconSearch,
  IconEdit,
  IconTrash,
  IconArrowUpRight,
  IconArrowRight,
  IconArrowLeft,
  IconChevronRight,
  IconChevronDown,
  IconChevronUp,
  IconSend,
  IconFilter,
  IconShare,
  IconCopy,
  IconUpload,
  IconShieldCheck,
  IconShieldLock,
  IconMail,
  IconPhone,
  IconBriefcase,
  IconPlus,
  IconX,
  IconDashboard,
  IconUser,
};

export function BrandLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_12px_rgba(255,87,51,0.4)]"
      >
        <defs>
          <linearGradient id="mh-sunset" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF5733" />
            <stop offset="50%" stopColor="#FF7854" />
            <stop offset="100%" stopColor="#843DF5" />
          </linearGradient>
          <linearGradient id="mh-glow" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#843DF5" />
            <stop offset="100%" stopColor="#FFB300" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="12" fill="#131218" />
        <rect x="0.5" y="0.5" width="39" height="39" rx="11.5" stroke="rgba(255,255,255,0.12)" />
        <path
          d="M10 28V12L17 21L24 12V28"
          stroke="url(#mh-sunset)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="30" cy="14" r="3" fill="url(#mh-glow)" />
        <path
          d="M26 28L30 22"
          stroke="url(#mh-glow)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function SocialIcon({
  platform,
  className = "size-5",
  size = 20,
}: {
  platform: "youtube" | "instagram" | "x" | "twitter" | string;
  className?: string;
  size?: number;
}) {
  const norm = platform?.toLowerCase();
  if (norm === "youtube") {
    return <IconBrandYoutube className={`text-red-500 hover:text-red-400 transition-colors ${className}`} size={size} stroke={1.8} />;
  }
  if (norm === "instagram" || norm === "insta") {
    return <IconBrandInstagram className={`text-pink-500 hover:text-pink-400 transition-colors ${className}`} size={size} stroke={1.8} />;
  }
  if (norm === "x" || norm === "twitter") {
    return <IconBrandX className={`text-foreground hover:text-muted-foreground transition-colors ${className}`} size={size} stroke={1.8} />;
  }
  return <IconExternalLink className={className} size={size} stroke={1.8} />;
}
