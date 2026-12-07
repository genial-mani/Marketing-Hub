'use client';

import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "@/Context/UserContext";
import axios from "axios";
import Loader from "@/Components/Loader";
import InfluencerPromotionCard from "@/Components/InfluencerPromotionCard";
import { useParams, useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";
import { Badge } from "@/Components/ui/badge";
import { Input } from "@/Components/ui/input";
import ErrComponent from "@/Components/ErrComponent";
import {
  IconDashboard,
  IconPlus,
  IconSearch,
  IconX,
  IconSparkles,
  IconBrandYoutube,
  IconBrandInstagram,
  IconBrandX,
  IconChartBar,
} from "@/Components/Icons";

export default function InfluencerDashboardPage() {
  const [promotions, setPromotions] = useState<any[]>([]);
  const { currentUser } = useContext(UserContext) || {};
  const [clients, setClients] = useState<any[]>([]);
  const [selectedClient, setSelectedClient] = useState<any>(null);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [promotionId, setPromotionId] = useState<any>(null);
  const [isUpdated, setIsUpdated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const [formData, setFormData] = useState<any>({
    clientId: "",
    promotionName: "",
    youtube: { url: "", postType: "video" },
    instagram: { url: "", postType: "post" },
    twitter: { url: "", postType: "post" },
  });

  const params = useParams();
  const id = (params?.id as string) || currentUser?.id;
  const router = useRouter();
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '/api';

  useEffect(() => {
    if (currentUser && currentUser.id !== id) {
      router.push("/");
    }
  }, [currentUser, id, router]);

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
  }, [isUpdated, baseUrl]);

  useEffect(() => {
    const getClients = async () => {
      try {
        const response = await axios.get(`${baseUrl}/clients`);
        const data = Array.isArray(response?.data) ? response.data : [];
        setClients(data);
      } catch (error) {
        console.error("error fetching clients:", error);
      }
    };
    getClients();
  }, [baseUrl]);

  const toggleForm = () => {
    setIsFormOpen(!isFormOpen);
    if (isFormOpen) {
      // reset form
      setFormData({
        clientId: "",
        promotionName: "",
        youtube: { url: "", postType: "video" },
        instagram: { url: "", postType: "post" },
        twitter: { url: "", postType: "post" },
      });
      setSelectedClient(null);
      setIsUpdating(false);
      setPromotionId(null);
      setErr(null);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name.includes(".")) {
      const [platform, field] = name.split(".");
      setFormData((prev: any) => ({
        ...prev,
        [platform]: {
          ...prev[platform],
          [field]: value,
        },
      }));
    } else {
      setFormData((prev: any) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.clientId) {
      setErr("Please select a brand/client for this promotion.");
      return;
    }
    if (!formData.promotionName) {
      setErr("Please enter a campaign or product title.");
      return;
    }

    setErr(null);
    try {
      if (!isUpdating) {
        await axios.post(
          `${baseUrl}/promotions`,
          { ...formData, influencerId: id },
          {
            headers: { Authorization: `Bearer ${currentUser?.token}` },
          }
        );
      } else {
        await axios.patch(
          `${baseUrl}/promotions/${promotionId}`,
          formData,
          {
            headers: { Authorization: `Bearer ${currentUser?.token}` },
          }
        );
      }
      setIsUpdated((prev) => !prev);
      toggleForm();
    } catch (error: any) {
      console.error(error);
      setErr(error?.response?.data?.message || "Failed to save promotion campaign.");
    }
  };

  const filteredClients = clients.filter(
    (c) =>
      c?.businessName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c?.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const influencerPromotions = promotions.filter(
    (p) => p.influencerId?._id === id || p.influencerId === id
  );

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <Badge variant="sunset" className="mb-1 gap-1">
            <IconDashboard size={12} /> Creator Studio Hub
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Campaign Deals & Deliverables
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Log and update your active promotional deliverables across YouTube, Instagram, and X.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleForm}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sunset-500 to-sunset-600 hover:from-sunset-400 text-white text-xs font-bold shadow-glow transition-all"
        >
          <IconPlus size={16} />
          {isFormOpen ? "Close Modal" : "Create Deal Entry"}
        </button>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border border-border/70 bg-card/80 backdrop-blur-sm">
          <span className="text-xs text-muted-foreground uppercase font-semibold">Active Campaigns</span>
          <p className="text-2xl font-extrabold text-foreground mt-1">{influencerPromotions.length}</p>
        </div>
        <div className="p-4 rounded-xl border border-border/70 bg-card/80 backdrop-blur-sm">
          <span className="text-xs text-muted-foreground uppercase font-semibold">Client Escrow</span>
          <p className="text-2xl font-extrabold text-emerald-400 mt-1">Verified Partners</p>
        </div>
        <div className="p-4 rounded-xl border border-border/70 bg-card/80 backdrop-blur-sm">
          <span className="text-xs text-muted-foreground uppercase font-semibold">Attribution API</span>
          <p className="text-2xl font-extrabold text-sunset-500 mt-1">Multi-Channel Active</p>
        </div>
      </div>

      {/* Promotions List */}
      <div className="space-y-4">
        {influencerPromotions.length > 0 ? (
          influencerPromotions.map((promotion) => (
            <InfluencerPromotionCard
              key={promotion._id}
              promotion={promotion}
              setPromotionId={setPromotionId}
              setIsUpdating={setIsUpdating}
              isUpdated={isUpdated}
              setIsUpdated={setIsUpdated}
              isUpdating={isUpdating}
              setSelectedClient={setSelectedClient}
              setFormData={setFormData}
              setIsFormOpen={setIsFormOpen}
              toggleForm={toggleForm}
              isFormOpen={isFormOpen}
            />
          ))
        ) : (
          <div className="text-center py-20 rounded-2xl border border-dashed border-border/80 bg-card/40 p-8">
            <IconChartBar size={36} className="mx-auto text-muted-foreground mb-3" />
            <h3 className="text-base font-bold text-foreground">No campaign deliverables logged</h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-sm mx-auto">
              Add your first brand collaboration to start tracking live video and post metrics.
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={toggleForm}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sunset-500 text-white text-xs font-bold hover:bg-sunset-600 transition-colors"
              >
                <IconPlus size={16} /> Log First Campaign Deal
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Campaign Create/Edit Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <h3 className="text-lg font-bold text-foreground">
                {isUpdating ? "Update Campaign Deliverables" : "Log New Brand Campaign"}
              </h3>
              <button
                type="button"
                onClick={toggleForm}
                className="p-1 rounded-lg text-muted-foreground hover:bg-muted"
              >
                <IconX size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Client Selection */}
              <div className="space-y-1.5 relative">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Select Partner Brand
                </label>
                <div className="relative">
                  <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                  <Input
                    placeholder="Search client by brand or username..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setIsSearchActive(true);
                    }}
                    onFocus={() => setIsSearchActive(true)}
                    className="pl-9 h-10"
                  />
                </div>

                {selectedClient && (
                  <div className="flex items-center gap-3 p-2 rounded-xl bg-muted/60 border border-border/70 mt-2">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={selectedClient.profilePicture} />
                      <AvatarFallback>
                        {(selectedClient.businessName || selectedClient.username || "B")[0]?.toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-foreground">
                        {selectedClient.businessName || selectedClient.name}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        @{selectedClient.username}
                      </span>
                    </div>
                  </div>
                )}

                {isSearchActive && searchTerm && (
                  <div className="absolute top-full left-0 right-0 z-20 mt-1 max-h-44 overflow-y-auto rounded-xl border border-border bg-card p-1 shadow-2xl">
                    {filteredClients.map((client) => (
                      <div
                        key={client._id}
                        onClick={() => {
                          setFormData({ ...formData, clientId: client._id });
                          setSelectedClient(client);
                          setIsSearchActive(false);
                        }}
                        className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                      >
                        <Avatar className="h-7 w-7">
                          <AvatarImage src={client.profilePicture} />
                          <AvatarFallback className="text-xs">
                            {(client.businessName || client.username || "C")[0]?.toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-foreground">
                            {client.businessName || client.name}
                          </span>
                          <span className="text-[10px] text-muted-foreground">
                            @{client.username}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Campaign Title */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Campaign / Product Title
                </label>
                <Input
                  name="promotionName"
                  value={formData.promotionName}
                  onChange={handleChange}
                  placeholder="e.g. Q4 Wireless Earbuds Sponsored Feature"
                  required
                />
              </div>

              {/* YouTube Channel Info */}
              <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                  <IconBrandYoutube size={16} className="text-red-500" />
                  YouTube Deliverable
                </div>
                <Input
                  name="youtube.url"
                  value={formData.youtube.url}
                  onChange={handleChange}
                  placeholder="https://youtube.com/watch?v=..."
                  className="h-9 text-xs"
                />
                <select
                  name="youtube.postType"
                  value={formData.youtube.postType}
                  onChange={handleChange}
                  className="w-full h-9 rounded-xl border border-border bg-card px-3 text-xs text-foreground focus:outline-none"
                >
                  <option value="video">Standard Video (Long-form)</option>
                  <option value="short">YouTube Shorts</option>
                </select>
              </div>

              {/* Instagram Channel Info */}
              <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                  <IconBrandInstagram size={16} className="text-pink-500" />
                  Instagram Deliverable
                </div>
                <Input
                  name="instagram.url"
                  value={formData.instagram.url}
                  onChange={handleChange}
                  placeholder="https://instagram.com/p/..."
                  className="h-9 text-xs"
                />
                <select
                  name="instagram.postType"
                  value={formData.instagram.postType}
                  onChange={handleChange}
                  className="w-full h-9 rounded-xl border border-border bg-card px-3 text-xs text-foreground focus:outline-none"
                >
                  <option value="post">Feed Post</option>
                  <option value="reel">Instagram Reel</option>
                </select>
              </div>

              {/* Twitter / X Channel Info */}
              <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                  <IconBrandX size={16} />
                  X / Twitter Deliverable
                </div>
                <Input
                  name="twitter.url"
                  value={formData.twitter.url}
                  onChange={handleChange}
                  placeholder="https://x.com/username/status/..."
                  className="h-9 text-xs"
                />
                <select
                  name="twitter.postType"
                  value={formData.twitter.postType}
                  onChange={handleChange}
                  className="w-full h-9 rounded-xl border border-border bg-card px-3 text-xs text-foreground focus:outline-none"
                >
                  <option value="post">Standard Tweet / Post</option>
                  <option value="video">Video Tweet</option>
                </select>
              </div>

              {err && <ErrComponent err={err} />}

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={toggleForm}
                  className="px-4 py-2 rounded-xl border border-border text-xs font-semibold text-foreground hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-sunset-500 to-sunset-600 text-white text-xs font-bold shadow-glow"
                >
                  {isUpdating ? "Save Campaign Changes" : "Publish Campaign"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
