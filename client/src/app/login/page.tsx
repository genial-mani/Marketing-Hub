'use client';

import React, { useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UserContext } from '@/Context/UserContext';
import axios from 'axios';
import Loader from '@/Components/Loader';
import ErrComponent from '@/Components/ErrComponent';
import { Input } from '@/Components/ui/input';
import { BrandLogo, IconUsers, IconBuildingSkyscraper, IconArrowRight, IconShieldLock } from '@/Components/Icons';

export default function LoginPage() {
  const [userData, setUserData] = useState({
    username: "",
    password: "",
    role: "Influencer",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [err, setErr] = useState('');

  const router = useRouter();
  const { currentUser, setCurrentUser } = useContext(UserContext) || {};
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '/api';

  const changeInputHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const loginUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setErr('');
      setIsLoading(true);
      const response = await axios.post(`${baseUrl}/users/login`, userData);
      const user = response.data;
      setCurrentUser(user);
      router.push('/');
      setIsLoading(false);
    } catch (error: any) {
      console.error(error);
      setIsLoading(false);
      setErr(error?.response?.data?.message || 'Login failed. Please check credentials.');
    }
  };

  useEffect(() => {
    if (currentUser?.token) {
      router.push('/');
    }
  }, [currentUser?.token, router]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-border/80 bg-card/90 p-8 shadow-2xl backdrop-blur-xl space-y-6">
        {/* Brand & Title */}
        <div className="text-center space-y-2">
          <BrandLogo className="w-12 h-12 mx-auto mb-2" />
          <h1 className="text-2xl font-extrabold text-foreground tracking-tight">
            Sign In to Marketing<span className="text-sunset-500">Hub</span>
          </h1>
          <p className="text-xs text-muted-foreground">
            Access your creator dashboard or brand campaign console
          </p>
        </div>

        {/* Role Selector Pill */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block text-center">
            Select Account Role
          </label>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-muted/60 border border-border/50">
            <button
              type="button"
              onClick={() => setUserData((prev) => ({ ...prev, role: 'Influencer' }))}
              className={`flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold transition-all ${
                userData.role === 'Influencer'
                  ? 'bg-card text-foreground shadow-sm border border-border/60'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <IconUsers size={16} className={userData.role === 'Influencer' ? 'text-sunset-500' : ''} />
              Influencer / Creator
            </button>
            <button
              type="button"
              onClick={() => setUserData((prev) => ({ ...prev, role: 'Client' }))}
              className={`flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold transition-all ${
                userData.role === 'Client'
                  ? 'bg-card text-foreground shadow-sm border border-border/60'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <IconBuildingSkyscraper size={16} className={userData.role === 'Client' ? 'text-sunset-500' : ''} />
              Brand / Client
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={loginUser} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Username
            </label>
            <Input
              name="username"
              value={userData.username}
              onChange={changeInputHandler}
              placeholder="Enter your username"
              required
              autoFocus
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Password
            </label>
            <Input
              type="password"
              name="password"
              value={userData.password}
              onChange={changeInputHandler}
              placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
              required
            />
          </div>

          {err && <ErrComponent err={err} />}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-sunset-500 via-sunset-600 to-sunset-700 text-white font-bold text-sm shadow-glow hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <div className="scale-75"><Loader /></div>
            ) : (
              <>
                <span>Sign In to Console</span>
                <IconArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {/* Footer Link */}
        <div className="text-center pt-2 border-t border-border/50 text-xs text-muted-foreground">
          Don&apos;t have an account yet?{" "}
          <Link href="/signup" className="text-sunset-500 font-bold hover:underline">
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
}
