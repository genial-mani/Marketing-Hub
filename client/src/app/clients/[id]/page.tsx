'use client';

import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { UserContext } from "@/Context/UserContext";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Loader from "@/Components/Loader";
import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";
import { Badge } from "@/Components/ui/badge";
import {
  IconMessageDots,
  IconEdit,
  IconBuildingSkyscraper,
  IconMail,
  IconPhone,
  IconShieldCheck,
  IconArrowLeft,
  IconSparkles,
} from "@/Components/Icons";

export default function ClientProfilePage() {
  const [client, setClient] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { currentUser } = useContext(UserContext) || {};
  const params = useParams();
  const clientId = params?.id as string;
  const router = useRouter();
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '/api';

  useEffect(() => {
    const fetchClient = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(`${baseUrl}/clients/${clientId}`);
        setClient(response?.data);
        setIsLoading(false);
      } catch (error) {
        setIsLoading(false);
        console.error(error);
      }
    };
    if (clientId) {
      fetchClient();
    }
  }, [clientId, baseUrl]);

  const createChat = async () => {
    if (!currentUser?.id) {
      router.push("/login");
      return;
    }
    try {
      await axios.post(
        `${baseUrl}/chat`,
        { senderId: currentUser?.id, receiverId: clientId },
        { headers: { Authorization: `Bearer ${currentUser?.token}` } }
      );
      router.push('/chat');
    } catch (error) {
      console.error("error creating chat", error);
      router.push('/chat');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  const isOwner = currentUser?.id === clientId;
  const hasCustomBg = Boolean(client?.backgroundImage && !client.backgroundImage.includes("/assets/"));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Back link */}
      <Link
        href="/clients"
        className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
      >
        <IconArrowLeft size={16} /> Back to Brand Directory
      </Link>

      {/* Hero Card */}
      <div className="relative rounded-3xl border border-border/80 bg-card/90 shadow-sm backdrop-blur-md overflow-hidden">
        {/* Banner Cover */}
        <div className="relative h-48 sm:h-64 w-full bg-gradient-to-r from-sunset-500/25 via-secondary/20 to-accent/25 overflow-hidden">
          {hasCustomBg && (
            <img
              src={client?.backgroundImage}
              alt=""
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
        </div>

        {/* Profile Content */}
        <div className="relative px-6 sm:px-8 pb-8 pt-0 -mt-16 sm:-mt-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
            <Avatar className="h-28 w-28 sm:h-32 sm:w-32 rounded-2xl border-4 border-card ring-2 ring-border shadow-2xl bg-card">
              <AvatarImage src={client?.profilePicture} />
              <AvatarFallback className="text-3xl font-extrabold">
                {(client?.businessName || client?.name || client?.username || "B")[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  {client?.businessName || client?.name || client?.username}
                </h1>
                <Badge variant="sunset" className="gap-1 py-0.5">
                  <IconShieldCheck size={13} /> Verified Brand
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground font-medium">
                @{client?.username}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {!isOwner && (
              <button
                type="button"
                onClick={createChat}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sunset-500 to-sunset-600 hover:from-sunset-400 hover:to-sunset-500 text-white font-bold text-sm shadow-glow transition-all"
              >
                <IconMessageDots size={18} />
                Message Brand
              </button>
            )}

            {isOwner && (
              <Link
                href={`/clients/${clientId}/edit`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-card hover:bg-muted font-bold text-sm text-foreground transition-all"
              >
                <IconEdit size={16} />
                Edit Profile
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Details Grid (Linear Architecture) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Col 1 & 2: Overview */}
        <div className="md:col-span-2 space-y-6">
          <div className="rounded-2xl border border-border/80 bg-card/90 p-6 space-y-4 backdrop-blur-md">
            <h2 className="text-base font-bold text-foreground flex items-center gap-2">
              <IconBuildingSkyscraper size={18} className="text-sunset-500" />
              Company & Product Intelligence
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3.5 rounded-xl bg-muted/40 border border-border/40 space-y-1">
                <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                  Brand / Product Name
                </span>
                <p className="font-bold text-foreground">
                  {client?.businessName ? client.businessName.toUpperCase() : "Verified Partner"}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-muted/40 border border-border/40 space-y-1">
                <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                  Primary Contact Person
                </span>
                <p className="font-bold text-foreground">
                  {client?.name || client?.username || "Authorized Representative"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Col 3: Direct Contact Information */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-border/80 bg-card/90 p-6 space-y-4 backdrop-blur-md">
            <h2 className="text-base font-bold text-foreground">
              Official Contact
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="p-2 rounded-xl bg-muted text-foreground">
                  <IconMail size={16} />
                </div>
                <div className="flex flex-col truncate">
                  <span className="text-xs text-muted-foreground">Official Email</span>
                  <span className="text-xs font-semibold text-foreground truncate">
                    {client?.email || "Protected"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="p-2 rounded-xl bg-muted text-foreground">
                  <IconPhone size={16} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground">Contact Phone</span>
                  <span className="text-xs font-semibold text-foreground">
                    {client?.mobileNumber || "Private on record"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
