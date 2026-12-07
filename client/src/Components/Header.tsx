"use client";

import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserContext } from "@/Context/UserContext";
import { ThemeToggle } from "./ThemeToggle";
import { BrandLogo } from "./Icons";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  IconMessageDots,
  IconUser,
  IconDashboard,
  IconLogout,
  IconMenu2,
  IconX,
  IconSparkles,
  IconChevronDown,
} from "@tabler/icons-react";

const Header = () => {
  const { currentUser } = useContext(UserContext) || {};
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Find Clients", href: "/clients" },
    { label: "Discover Influencers", href: "/influencers" },
    { label: "Messages", href: "/chat", icon: IconMessageDots },
  ];

  const profileHref = currentUser?.id
    ? `/${currentUser.role === "Influencer" ? "influencers" : "clients"}/${currentUser.id}`
    : "/login";

  const dashboardHref = currentUser?.id
    ? `/${currentUser.role === "Influencer" ? "influencers" : "clients"}/${currentUser.id}/dashboard`
    : "/login";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border shadow-surface-dark"
          : "bg-background/50 backdrop-blur-md border-b border-border/40"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <BrandLogo className="w-9 h-9 transition-transform group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text">
              Marketing<span className="text-sunset-500">Hub</span>
            </span>
            <span className="text-[10px] tracking-wider uppercase font-semibold text-muted-foreground -mt-1 hidden sm:block">
              Creator OS
            </span>
          </div>
        </Link>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-1.5 p-1 rounded-2xl bg-card/60 border border-border/60 backdrop-blur-md">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                  isActive
                    ? "bg-sunset-500/10 text-sunset-500 shadow-sm border border-sunset-500/20 font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {item.icon && <item.icon size={16} stroke={2} />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Section: Theme Toggle & User Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          {currentUser?.id ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-2.5 p-1 pl-2 pr-3 rounded-2xl border border-border bg-card/80 hover:bg-muted/80 backdrop-blur-sm transition-all focus:outline-none"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={currentUser?.profile_pic}
                      alt={currentUser.username}
                    />
                    <AvatarFallback>
                      {(currentUser.username || "U")[0]?.toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden sm:flex flex-col text-left">
                    <span className="text-xs font-semibold leading-tight text-foreground max-w-[100px] truncate">
                      {currentUser.username}
                    </span>
                    <span className="text-[10px] text-sunset-500 font-medium leading-none">
                      {currentUser.role}
                    </span>
                  </div>
                  <IconChevronDown size={14} className="text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-56 p-1.5">
                <div className="px-2.5 py-2">
                  <p className="text-sm font-bold text-foreground">
                    {currentUser.username}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    @{currentUser.username}
                  </p>
                  <span className="inline-block mt-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-sunset-500/15 text-sunset-500 border border-sunset-500/20">
                    {currentUser.role} Account
                  </span>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link
                    href={profileHref}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <IconUser size={16} />
                    View Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href={dashboardHref}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <IconDashboard size={16} />
                    Console Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/chat"
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <IconMessageDots size={16} />
                    Live Messages
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  asChild
                  className="text-destructive focus:bg-destructive/10 focus:text-destructive"
                >
                  <Link
                    href="/logout"
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <IconLogout size={16} />
                    Sign Out
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                href="/login"
                className="px-4 py-2 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="px-4.5 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-sunset-500 to-sunset-600 hover:from-sunset-400 hover:to-sunset-500 text-white shadow-glow transition-all flex items-center gap-1.5"
              >
                <IconSparkles size={16} />
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-xl border border-border bg-card/80 text-foreground"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <IconX size={20} /> : <IconMenu2 size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-border bg-card/95 backdrop-blur-2xl px-4 py-4 space-y-2">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-muted text-foreground"
            >
              {item.icon && <item.icon size={18} className="text-sunset-500" />}
              {item.label}
            </Link>
          ))}
          {!currentUser?.id && (
            <div className="pt-2 border-t border-border flex flex-col gap-2">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center py-2.5 rounded-xl border border-border text-sm font-semibold hover:bg-muted"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center py-2.5 rounded-xl bg-gradient-to-r from-sunset-500 to-sunset-600 text-white text-sm font-semibold shadow-glow"
              >
                Create Account
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
