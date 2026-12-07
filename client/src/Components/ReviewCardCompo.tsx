import React from "react";
import moment from "moment";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { IconStarFilled } from "@tabler/icons-react";

interface ReviewCardProps {
  review: {
    clientId?: {
      _id?: string;
      username?: string;
      profilePicture?: string;
      businessName?: string;
    };
    rating?: number | string;
    comment?: string;
    date?: string | Date;
  };
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  const ratingNum = Math.min(5, Math.max(1, parseInt(String(review?.rating || 5))));

  return (
    <div className="relative w-80 sm:w-96 p-5 mx-3 rounded-2xl border border-border/70 bg-card/95 text-foreground shadow-sm backdrop-blur-md transition-all hover:border-sunset-500/40">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 border border-border">
            <AvatarImage src={review?.clientId?.profilePicture} />
            <AvatarFallback>
              {(review?.clientId?.businessName || review?.clientId?.username || "B")[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            {review?.clientId?._id ? (
              <Link
                href={`/clients/${review.clientId._id}`}
                className="text-sm font-bold text-foreground hover:text-sunset-500 transition-colors"
              >
                {review?.clientId?.businessName || review?.clientId?.username || "Verified Partner"}
              </Link>
            ) : (
              <span className="text-sm font-bold text-foreground">
                {review?.clientId?.businessName || review?.clientId?.username || "Verified Partner"}
              </span>
            )}
            <span className="text-[11px] text-muted-foreground">
              {review?.date ? moment(review.date).fromNow() : "Recent verified collaboration"}
            </span>
          </div>
        </div>

        {/* Star Rating */}
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <IconStarFilled
              key={i}
              size={14}
              className={i < ratingNum ? "text-amber-400" : "text-muted-foreground/30"}
            />
          ))}
        </div>
      </div>

      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed italic line-clamp-3">
        &ldquo;{review?.comment || "Phenomenal creator partnership. The metrics and audience retention exceeded our projected KPIs."}&rdquo;
      </p>
    </div>
  );
};

export default ReviewCard;
