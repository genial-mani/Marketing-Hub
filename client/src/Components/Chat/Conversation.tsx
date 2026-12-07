'use client';

import axios from "axios";
import React, { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

interface ConversationProps {
  online: boolean;
  currentUser: any;
  chat: any;
  isActive?: boolean;
}

const Conversation: React.FC<ConversationProps> = ({ online, currentUser, chat, isActive }) => {
  const [userData, setUserData] = useState<any>(null);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '/api';

  useEffect(() => {
    const userId = chat?.members?.find((id: string) => id !== currentUser?.id);
    if (!userId) return;

    const getUserData = async () => {
      try {
        const response = await axios.get(`${baseUrl}/users/${userId}`);
        setUserData(response?.data?.user);
      } catch (e) {
        console.error(e);
      }
    };
    getUserData();
  }, [currentUser?.id, chat, baseUrl]);

  const name = userData?.name || userData?.businessName || userData?.username || "Collaborator";

  return (
    <div
      className={`group w-full p-3 rounded-2xl flex items-center gap-3.5 cursor-pointer transition-all ${
        isActive
          ? "bg-sunset-500/15 border border-sunset-500/30 text-foreground"
          : "hover:bg-muted/70 text-foreground/90 border border-transparent"
      }`}
    >
      <div className="relative">
        <Avatar className="h-11 w-11 rounded-xl border border-border">
          <AvatarImage src={userData?.profilePicture} />
          <AvatarFallback className="font-bold text-xs">
            {name[0]?.toUpperCase()}
          </AvatarFallback>
        </Avatar>
        {online && (
          <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-card" />
          </span>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-foreground truncate">
            {name}
          </h4>
          <span className="text-[10px] text-muted-foreground uppercase font-semibold">
            {userData?.role || ""}
          </span>
        </div>
        <p className="text-[11px] text-muted-foreground truncate mt-0.5">
          @{userData?.username || "partner"} &bull; {online ? "Online now" : "Offline"}
        </p>
      </div>
    </div>
  );
};

export default Conversation;
