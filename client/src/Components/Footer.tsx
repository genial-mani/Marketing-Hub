import React from 'react';
import Link from 'next/link';
import { BrandLogo } from './Icons';
import { IconFlame, IconArrowUpRight, IconBrandGithub, IconBrandTwitter, IconBrandDiscord } from '@tabler/icons-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-20 border-t border-border bg-card/60 backdrop-blur-xl">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-sunset-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo className="w-8 h-8" />
              <span className="font-extrabold text-xl tracking-tight text-foreground">
                Marketing<span className="text-sunset-500">Hub</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              The high-performance collaboration engine connecting visionary brands with top-tier creators. Real-time metrics, verifiable ROI, seamless contract escrow.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              All Systems Operational &bull; 99.98% Uptime
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Platform
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/clients" className="text-foreground/80 hover:text-sunset-500 transition-colors inline-flex items-center gap-1">
                  Brand Directory <IconArrowUpRight size={13} className="opacity-60" />
                </Link>
              </li>
              <li>
                <Link href="/influencers" className="text-foreground/80 hover:text-sunset-500 transition-colors inline-flex items-center gap-1">
                  Creator Network <IconArrowUpRight size={13} className="opacity-60" />
                </Link>
              </li>
              <li>
                <Link href="/chat" className="text-foreground/80 hover:text-sunset-500 transition-colors inline-flex items-center gap-1">
                  Secure Workspace <IconArrowUpRight size={13} className="opacity-60" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal / Social */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Company
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-foreground/80 hover:text-sunset-500 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/" className="text-foreground/80 hover:text-sunset-500 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/" className="text-foreground/80 hover:text-sunset-500 transition-colors">
                  Security Whitepaper
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MarketingHub Inc. Architected for peak creator economy performance.</p>
          <div className="flex items-center gap-4 text-foreground/60">
            <span className="hover:text-sunset-500 transition-colors cursor-pointer"><IconBrandTwitter size={18} /></span>
            <span className="hover:text-sunset-500 transition-colors cursor-pointer"><IconBrandDiscord size={18} /></span>
            <span className="hover:text-sunset-500 transition-colors cursor-pointer"><IconBrandGithub size={18} /></span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
