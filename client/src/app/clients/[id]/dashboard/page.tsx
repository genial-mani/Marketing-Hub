'use client';

import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from '@/Context/UserContext';
import axios from 'axios';
import Loader from '@/Components/Loader';
import ClientPromotionCard from '@/Components/ClientPromotionCard';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Badge } from '@/Components/ui/badge';
import {
  IconDashboard,
  IconSparkles,
  IconUsers,
  IconChartBar,
  IconArrowRight,
} from '@/Components/Icons';

export default function ClientDashboardPage() {
  const [promotions, setPromotions] = useState<any[]>([]);
  const { currentUser } = useContext(UserContext) || {};
  const [isLoading, setIsLoading] = useState(false);
  const params = useParams();
  const clientId = (params?.id as string) || currentUser?.id;

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '/api';

  useEffect(() => {
    const getPromotions = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(`${baseUrl}/promotions`);
        const data = Array.isArray(response?.data) ? response.data : [];
        setPromotions(data);
        setIsLoading(false);
      } catch (error) {
        console.error(error);
        setIsLoading(false);
      }
    };
    getPromotions();
  }, [baseUrl]);

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  const clientPromotions = promotions.filter(
    (p) => p.clientId?._id === clientId || p.clientId === clientId
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <Badge variant="sunset" className="mb-1 gap-1">
            <IconDashboard size={12} /> Brand Operations Console
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Campaign Telemetry & Active Deals
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Monitor real-time engagement performance across all contracted creators.
          </p>
        </div>

        <Link
          href="/influencers"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sunset-500 to-sunset-600 hover:from-sunset-400 text-white text-xs font-bold shadow-glow transition-all"
        >
          <IconUsers size={16} />
          Hire New Creators
        </Link>
      </div>

      {/* Summary Chips */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border border-border/70 bg-card/80 backdrop-blur-sm">
          <span className="text-xs text-muted-foreground uppercase font-semibold">Total Campaigns</span>
          <p className="text-2xl font-extrabold text-foreground mt-1">{clientPromotions.length}</p>
        </div>
        <div className="p-4 rounded-xl border border-border/70 bg-card/80 backdrop-blur-sm">
          <span className="text-xs text-muted-foreground uppercase font-semibold">Active Channels</span>
          <p className="text-2xl font-extrabold text-sunset-500 mt-1">YouTube &bull; IG &bull; X</p>
        </div>
        <div className="p-4 rounded-xl border border-border/70 bg-card/80 backdrop-blur-sm">
          <span className="text-xs text-muted-foreground uppercase font-semibold">Telemetry Status</span>
          <p className="text-2xl font-extrabold text-emerald-400 mt-1">Streaming Live</p>
        </div>
      </div>

      {/* Promotions List */}
      <div className="space-y-4">
        {clientPromotions.length > 0 ? (
          clientPromotions.map((promotion, index) => (
            <ClientPromotionCard key={promotion._id || index} promotion={promotion} />
          ))
        ) : (
          <div className="text-center py-20 rounded-2xl border border-dashed border-border/80 bg-card/40 p-8">
            <IconChartBar size={36} className="mx-auto text-muted-foreground mb-3" />
            <h3 className="text-base font-bold text-foreground">No active campaigns running</h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-sm mx-auto">
              You haven&apos;t booked any influencer promotions yet. Discover verified creators and launch a collaborative campaign.
            </p>
            <div className="mt-5">
              <Link
                href="/influencers"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sunset-500 text-white text-xs font-bold hover:bg-sunset-600 transition-colors"
              >
                Browse Influencer Directory <IconArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
