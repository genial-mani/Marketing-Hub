'use client';

import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import Link from "next/link";
import Loader from "@/Components/Loader";
import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";
import { Badge } from "@/Components/ui/badge";
import { Input } from "@/Components/ui/input";
import {
  IconSearch,
  IconBuildingSkyscraper,
  IconArrowUpRight,
  IconMail,
  IconSparkles,
  IconBriefcase,
} from "@/Components/Icons";

export default function ClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '/api';

  useEffect(() => {
    const fetchClients = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(`${baseUrl}/clients`);
        const data = Array.isArray(response?.data) ? response.data : [];
        setClients(data);
        setIsLoading(false);
      } catch (error) {
        setIsLoading(false);
        console.error(error);
      }
    };
    fetchClients();
  }, [baseUrl]);

  const filteredClients = useMemo(() => {
    if (!searchQuery) return clients;
    const q = searchQuery.toLowerCase();
    return clients.filter(
      (c) =>
        c?.businessName?.toLowerCase().includes(q) ||
        c?.name?.toLowerCase().includes(q) ||
        c?.username?.toLowerCase().includes(q) ||
        c?.email?.toLowerCase().includes(q)
    );
  }, [clients, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/60 pb-6">
        <div className="space-y-1">
          <Badge variant="sunset" className="mb-1">
            Brand Ecosystem
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Verified Brands & Clients
          </h1>
          <p className="text-sm text-muted-foreground">
            Connect directly with verified businesses seeking high-conversion creator campaigns.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <IconSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground size-4.5" />
          <Input
            placeholder="Search by brand, name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11 bg-card/90"
          />
        </div>
      </div>

      {/* Directory Grid */}
      {isLoading ? (
        <div className="py-24 flex justify-center">
          <Loader />
        </div>
      ) : filteredClients.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClients.map((client, index) => {
            const hasCustomBg = Boolean(client?.backgroundImage && !client.backgroundImage.includes("/assets/"));

            return (
              <Link
                href={`/clients/${client._id}`}
                key={client._id || index}
                className="group relative flex flex-col rounded-2xl border border-border/80 bg-card/90 overflow-hidden shadow-sm backdrop-blur-md transition-all duration-300 hover:border-sunset-500/40 hover:-translate-y-1 hover:shadow-glow"
              >
                {/* Card Banner */}
                <div className="relative h-28 w-full overflow-hidden bg-gradient-to-r from-sunset-500/20 via-secondary/15 to-accent/20">
                  {hasCustomBg && (
                    <img
                      src={client.backgroundImage}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80" />
                </div>

                {/* Content */}
                <div className="relative px-5 pb-5 pt-0 flex-1 flex flex-col justify-between -mt-10">
                  <div>
                    {/* Avatar */}
                    <div className="flex items-end justify-between mb-3">
                      <Avatar className="h-18 w-18 border-4 border-card ring-2 ring-border shadow-md">
                        <AvatarImage src={client?.profilePicture} />
                        <AvatarFallback>
                          {(client?.businessName || client?.name || client?.username || "B")[0]?.toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <Badge variant="outline" className="text-[11px] font-semibold text-sunset-500 border-sunset-500/30">
                        Brand
                      </Badge>
                    </div>

                    {/* Brand details */}
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-foreground group-hover:text-sunset-500 transition-colors line-clamp-1">
                        {client?.businessName || client?.name || client?.username}
                      </h3>
                      <p className="text-xs text-muted-foreground font-medium">
                        @{client?.username}
                      </p>
                    </div>

                    {client?.name && client?.name !== client?.businessName && (
                      <p className="text-xs text-foreground/80 mt-2 flex items-center gap-1.5">
                        <IconBriefcase size={13} className="text-muted-foreground" />
                        <span className="font-medium">{client.name}</span>
                      </p>
                    )}

                    {client?.email && (
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5 truncate">
                        <IconMail size={13} className="shrink-0 text-muted-foreground" />
                        <span className="truncate">{client.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Card Action footer */}
                  <div className="pt-4 mt-4 border-t border-border/50 flex items-center justify-between text-xs font-semibold text-sunset-500">
                    <span>Inspect Brand Profile</span>
                    <IconArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 rounded-2xl border border-dashed border-border/80 bg-card/40 p-8">
          <IconBuildingSkyscraper size={36} className="mx-auto text-muted-foreground mb-3" />
          <h3 className="text-lg font-bold text-foreground">No brands found</h3>
          <p className="text-xs text-muted-foreground mt-1">
            Try adjusting your search query to discover more partner brands.
          </p>
        </div>
      )}
    </div>
  );
}
