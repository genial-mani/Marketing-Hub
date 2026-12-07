'use client';

import React, { useContext, useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";
import uploadImageToCloudinary from "@/CloudServices/cloudinaryServices";
import { UserContext } from "@/Context/UserContext";
import Loader from "@/Components/Loader";
import ToastMsg from "@/Components/ToastMsg";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";
import { Input } from "@/Components/ui/input";
import { Badge } from "@/Components/ui/badge";
import {
  IconArrowLeft,
  IconUpload,
  IconBuildingSkyscraper,
  IconMail,
  IconPhone,
  IconUser,
  IconCheck,
} from "@/Components/Icons";

export default function UpdateClientPage() {
  const params = useParams();
  const clientId = params?.id as string;
  const router = useRouter();
  const { currentUser } = useContext(UserContext) || {};

  const [client, setClient] = useState({
    name: "",
    email: "",
    username: "",
    mobileNumber: "",
    businessName: "",
    profilePicture: "",
    backgroundImage: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '/api';

  useEffect(() => {
    if (currentUser && currentUser.id !== clientId) {
      router.push('/');
    }
  }, [currentUser, clientId, router]);

  useEffect(() => {
    const getClient = async () => {
      try {
        if (!clientId) return;
        setIsLoading(true);
        const response = await axios.get(`${baseUrl}/clients/${clientId}`);
        if (response.data) {
          setClient((prev) => ({
            ...prev,
            ...response.data,
            profilePicture: response.data.profilePicture?.includes('/assets/') ? '' : (response.data.profilePicture || ""),
            backgroundImage: response.data.backgroundImage?.includes('/assets/') ? '' : (response.data.backgroundImage || ""),
          }));
        }
        setIsLoading(false);
      } catch (error) {
        console.error(error);
        setIsLoading(false);
      }
    };
    getClient();
  }, [clientId, baseUrl]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setClient({ ...client, [e.target.name]: e.target.value });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        setMsg('');
        setIsLoading(true);
        const imageUrl = await uploadImageToCloudinary(file);
        setClient((prev) => ({ ...prev, [e.target.name]: imageUrl }));
        setIsLoading(false);
        setMsg('Image uploaded! Save changes to persist.');
      } catch (error) {
        console.error("Error uploading image:", error);
        setIsLoading(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setMsg('');
      await axios.patch(
        `${baseUrl}/clients/${clientId}`,
        client,
        {
          headers: { Authorization: `Bearer ${currentUser?.token}` },
        }
      );
      setMsg("Brand profile updated successfully.");
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Link
        href={`/clients/${clientId}`}
        className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
      >
        <IconArrowLeft size={16} /> Cancel & Return to Profile
      </Link>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Banner and Avatar Editor */}
        <div className="rounded-3xl border border-border/80 bg-card/90 shadow-sm backdrop-blur-md overflow-hidden">
          <div className="relative h-44 sm:h-56 w-full bg-gradient-to-r from-sunset-500/25 via-secondary/20 to-accent/25 overflow-hidden flex items-center justify-center">
            {client.backgroundImage ? (
              <img
                src={client.backgroundImage}
                alt=""
                className="w-full h-full object-cover"
              />
            ) : null}
            <label className="absolute bottom-4 right-4 cursor-pointer inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-background/85 hover:bg-background text-foreground text-xs font-semibold backdrop-blur-md border border-border transition-all">
              <IconUpload size={14} />
              Change Cover
              <input
                type="file"
                name="backgroundImage"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          <div className="px-6 pb-6 pt-0 -mt-12 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <Avatar className="h-24 w-24 rounded-2xl border-4 border-card ring-2 ring-border shadow-xl bg-card">
                <AvatarImage src={client.profilePicture} />
                <AvatarFallback className="text-2xl font-bold">
                  {(client.businessName || client.username || "B")[0]?.toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground transition-all">
                <IconUpload size={14} />
                Upload Avatar
                <input
                  type="file"
                  name="profilePicture"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sunset-500 to-sunset-600 hover:from-sunset-400 hover:to-sunset-500 text-white font-bold text-sm shadow-glow transition-all"
            >
              <IconCheck size={18} />
              Save Profile
            </button>
          </div>
        </div>

        {/* Input Fields */}
        <div className="rounded-2xl border border-border/80 bg-card/90 p-6 sm:p-8 space-y-6 backdrop-blur-md">
          <h2 className="text-base font-bold text-foreground flex items-center gap-2">
            <IconBuildingSkyscraper size={18} className="text-sunset-500" />
            Brand Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Product / Brand Name
              </label>
              <Input
                name="businessName"
                value={client.businessName}
                onChange={handleChange}
                placeholder="e.g. Acme Corp"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Authorized Contact Name
              </label>
              <Input
                name="name"
                value={client.name}
                onChange={handleChange}
                placeholder="e.g. Alex Morgan"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Official Business Email
              </label>
              <Input
                type="email"
                name="email"
                value={client.email}
                onChange={handleChange}
                placeholder="name@company.com"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Mobile / Direct Phone
              </label>
              <Input
                name="mobileNumber"
                value={client.mobileNumber}
                onChange={handleChange}
                placeholder="+1 555-0199"
              />
            </div>
          </div>
        </div>
      </form>

      {msg && <ToastMsg text={msg} />}
    </div>
  );
}
