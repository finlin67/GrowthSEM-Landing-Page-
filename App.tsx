import React from 'react';
import GrowthSEMTile from './components/GrowthSEMTile';
import { 
  BarChart3, 
  Search, 
  Zap, 
  ArrowUp, 
  ArrowDown, 
  Users, 
  MousePointerClick, 
  ScanFace, 
  Copyright 
} from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 dark:text-white bg-background-light dark:bg-background-dark">
      <div className="layout-container flex h-full grow flex-col">
        {/* Top Navigation */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#224649] px-6 lg:px-10 py-3 bg-background-light dark:bg-background-dark">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4 text-primary">
              <div className="size-6 text-[#0ddff2]">
                <BarChart3 className="w-8 h-8" />
              </div>
              <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] ml-2">GrowthSEM</h2>
            </div>
            <label className="hidden md:flex flex-col min-w-40 !h-10 max-w-64">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                <div className="text-[#90c6cb] flex border-none bg-[#183234] items-center justify-center pl-4 rounded-l-lg">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#183234] focus:border-none h-full placeholder:text-[#90c6cb] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                  placeholder="Search insights..."
                />
              </div>
            </label>
          </div>
          <div className="flex flex-1 justify-end gap-8">
            <nav className="hidden md:flex items-center gap-9">
              <a className="text-slate-600 dark:text-white/80 hover:text-[#0ddff2] text-sm font-medium leading-normal transition-colors" href="#">Dashboard</a>
              <a className="text-slate-600 dark:text-white/80 hover:text-[#0ddff2] text-sm font-medium leading-normal transition-colors" href="#">Campaigns</a>
              <a className="text-slate-600 dark:text-white/80 hover:text-[#0ddff2] text-sm font-medium leading-normal transition-colors" href="#">Analytics</a>
              <a className="text-slate-600 dark:text-white/80 hover:text-[#0ddff2] text-sm font-medium leading-normal transition-colors" href="#">Optimization</a>
            </nav>
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#0ddff2] text-[#102123] text-sm font-bold leading-normal tracking-[0.015em] hover:brightness-110 transition-all">
              <span className="truncate">Book Demo</span>
            </button>
            <div 
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-[#0ddff2]/30" 
              style={{ backgroundImage: 'url("https://picsum.photos/100/100")' }}
            ></div>
          </div>
        </header>

        <main className="flex-1 flex justify-center py-12 px-4">
          <div className="max-w-[1200px] w-full flex flex-col lg:flex-row gap-12 items-center">
            {/* Hero Content */}
            <div className="flex-1 flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0ddff2]/10 text-[#0ddff2] text-xs font-bold uppercase tracking-wider w-fit">
                  <Zap className="w-4 h-4" />
                  AI-Powered Growth
                </span>
                <h1 className="text-slate-900 dark:text-white text-5xl font-black leading-tight tracking-[-0.033em] lg:text-6xl">
                  Scale Your Enterprise Paid Media with <span className="text-[#0ddff2]">AI Precision</span>
                </h1>
                <p className="text-slate-600 dark:text-white/70 text-lg font-normal leading-relaxed max-w-[540px]">
                  Optimize your SEM performance with real-time bidding, advanced intent targeting, and a industry-leading 4.8x average ROAS.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <button className="flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-6 bg-[#0ddff2] text-[#102123] text-base font-bold leading-normal tracking-[0.015em] hover:brightness-110 transition-all">
                  <span className="truncate">Get Started Now</span>
                </button>
                <button className="flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-6 bg-[#224649] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#2c5a5e] transition-all">
                  <span className="truncate">View Case Studies</span>
                </button>
              </div>
            </div>

            {/* Injected Visualization Component */}
            <GrowthSEMTile />
            
          </div>
        </main>

        {/* Stats Section */}
        <section className="px-4 py-12 border-t border-[#224649]">
          <div className="max-w-[960px] mx-auto">
            <div className="flex flex-wrap gap-4">
              <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 bg-[#183234] border border-[#224649]">
                <p className="text-white/60 text-sm font-medium leading-normal">Conversion Rate</p>
                <p className="text-white tracking-light text-3xl font-bold leading-tight">12.4%</p>
                <p className="text-[#0bda54] text-sm font-medium leading-normal flex items-center gap-1">
                  <ArrowUp className="w-4 h-4" /> +4.2%
                </p>
              </div>
              <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 bg-[#183234] border border-[#224649]">
                <p className="text-white/60 text-sm font-medium leading-normal">Ad Reach</p>
                <p className="text-white tracking-light text-3xl font-bold leading-tight">8.2M</p>
                <p className="text-[#0bda54] text-sm font-medium leading-normal flex items-center gap-1">
                  <ArrowUp className="w-4 h-4" /> +18%
                </p>
              </div>
              <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 bg-[#183234] border border-[#224649]">
                <p className="text-white/60 text-sm font-medium leading-normal">Retention Cost</p>
                <p className="text-white tracking-light text-3xl font-bold leading-tight">$1.15</p>
                <p className="text-[#0ddff2] text-sm font-medium leading-normal flex items-center gap-1">
                  <ArrowDown className="w-4 h-4" /> -22%
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Grid Features */}
        <section className="px-4 py-12 bg-background-dark/50">
          <div className="max-w-[960px] mx-auto">
            <h2 className="text-slate-900 dark:text-white text-2xl font-bold leading-tight tracking-[-0.015em] pb-8">Advanced Targeting Engine</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-4 rounded-xl border border-[#316368] bg-[#183234] p-6 hover:border-[#0ddff2]/50 transition-colors group">
                <div className="size-12 rounded-lg bg-[#0ddff2]/10 flex items-center justify-center text-[#0ddff2] group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-white text-lg font-bold">Demographic</h3>
                  <p className="text-[#90c6cb] text-sm leading-relaxed">Precision age, gender, and geo-location targeting across 200+ global markets.</p>
                </div>
              </div>
              <div className="flex flex-col gap-4 rounded-xl border border-[#316368] bg-[#183234] p-6 hover:border-[#0ddff2]/50 transition-colors group">
                <div className="size-12 rounded-lg bg-[#0ddff2]/10 flex items-center justify-center text-[#0ddff2] group-hover:scale-110 transition-transform">
                  <MousePointerClick className="w-6 h-6" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-white text-lg font-bold">Intent-Based</h3>
                  <p className="text-[#90c6cb] text-sm leading-relaxed">Real-time mapping of search behavior to capture high-conversion signals instantly.</p>
                </div>
              </div>
              <div className="flex flex-col gap-4 rounded-xl border border-[#316368] bg-[#183234] p-6 hover:border-[#0ddff2]/50 transition-colors group">
                <div className="size-12 rounded-lg bg-[#0ddff2]/10 flex items-center justify-center text-[#0ddff2] group-hover:scale-110 transition-transform">
                  <ScanFace className="w-6 h-6" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-white text-lg font-bold">Lookalike</h3>
                  <p className="text-[#90c6cb] text-sm leading-relaxed">AI modeling to discover and target new high-value audiences similar to your best customers.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-10 py-10 border-t border-[#224649] bg-background-dark">
          <div className="max-w-[960px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 text-white/40">
              <Copyright className="w-4 h-4" />
              <span className="text-sm">2024 GrowthSEM Analytics Inc. All rights reserved.</span>
            </div>
            <div className="flex gap-6">
              <a className="text-white/60 hover:text-white text-xs font-medium transition-colors" href="#">Privacy Policy</a>
              <a className="text-white/60 hover:text-white text-xs font-medium transition-colors" href="#">Terms of Service</a>
              <a className="text-white/60 hover:text-white text-xs font-medium transition-colors" href="#">Contact Support</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}