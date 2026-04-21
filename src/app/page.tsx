"use client";

import { useState, useEffect } from "react";
import { WebsiteData } from "@/lib/types";
import { WebsiteRenderer } from "@/components/preview/WebsiteRenderer";
import Lottie from "lottie-react";
import { 
  Globe, 
  Megaphone, 
  ShoppingCart, 
  LayoutGrid, 
  Zap, 
  FileText, 
  Layers, 
  Sparkles, 
  Box, 
  PlusCircle, 
  Server, 
  Terminal, 
  Type, 
  Bell, 
  HelpCircle,
  ChevronRight,
  MessageSquare,
  X
} from "lucide-react";

export default function Home() {
  const [data, setData] = useState<WebsiteData | null>(null);
  const [activePageId, setActivePageId] = useState("home");
  const [loading, setLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [animationData, setAnimationData] = useState<any>(null);
  const [sparkleData, setSparkleData] = useState<any>(null);

  useEffect(() => {
    // Portfolio/Web illustration
    fetch("https://assets9.lottiefiles.com/packages/lf20_q0vtqaxf.json")
      .then(res => res.json())
      .then(data => setAnimationData(data));
    
    // Decorative sparkles
    fetch("https://assets9.lottiefiles.com/packages/lf20_atun8vmo.json")
      .then(res => res.json())
      .then(data => setSparkleData(data));
  }, []);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt) return;
    
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const result = await res.json();
      if (result.error) throw new Error(result.error);
      setData(result);
      setIsGenerating(false);
    } catch (error) {
      console.error(error);
      alert("Failed to generate website.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container font-sans">
      {/* 1. Left Narrow Nav */}
      <aside className="sidebar-nav">
        <div className="logo-icon"><Zap size={24} fill="white" /></div>
        <div className="nav-icon active"><Globe size={20} /></div>
        <div className="nav-icon"><Megaphone size={20} /></div>
        <div className="nav-icon"><ShoppingCart size={20} /></div>
        <div className="nav-icon"><LayoutGrid size={20} /></div>
        <div className="nav-icon bottom"><Sparkles size={20} /></div>
      </aside>

      {/* 2. Sidebar Menu */}
      <aside className="sidebar-menu">
        <div className="title">Sites</div>
        <div className="menu-list">
          <div className="menu-item active">
            <FileText size={18} /> Landing Pages
          </div>
          <div className="menu-item">
            <Layers size={18} /> Funnels
          </div>
          <div className="menu-item">
            <Sparkles size={18} /> AI Page Builder
          </div>
          <div className="menu-item">
            <Box size={18} /> Global Blocks
          </div>
          <div className="menu-item">
            <PlusCircle size={18} /> Saved Templates
          </div>
          <div className="menu-item">
            <Server size={18} /> Domains
          </div>
          <div className="menu-item">
            <Terminal size={18} /> Global Scripts
          </div>
          <div className="menu-item">
            <Type size={18} /> Custom Fonts
          </div>
        </div>
      </aside>

      {/* 3. Main wrapper */}
      <div className="main-wrapper">
        {/* Banner */}
        <div className="top-banner">
          <Sparkles size={14} />
          <span>AI Page Builder <span className="banner-badge">NEW</span> — Build pages from a prompt. Design and Branding handled.</span>
          <a href="#" style={{ color: 'white', fontWeight: 700, marginLeft: '8px' }}>Try Now →</a>
          <X size={14} style={{ marginLeft: 'auto', opacity: 0.6, cursor: 'pointer' }} />
        </div>

        {/* Header */}
        <header className="top-header">
          <div className="project-switcher">
            <div className="project-icon" style={{ backgroundColor: '#4b5563' }}>P</div>
            Personal Projects
            <ChevronRight size={14} style={{ transform: 'rotate(90deg)' }} />
          </div>
          <div className="header-link">Teams</div>
          
          <div className="trial-badge">14 Days Left In Free Trial</div>
          <button className="btn-upgrade">Upgrade</button>
          
          <div className="header-link" style={{ marginLeft: '16px' }}>
            What's New <span className="badge-red" style={{ position: 'static', padding: '2px 6px' }}>3</span>
          </div>

          <div className="header-icons">
            <Bell size={18} color="#6b7280" />
            <HelpCircle size={18} color="#6b7280" />
          </div>

          <div className="user-profile">
            <div className="avatar">MI</div>
            Majedul Islam
            <ChevronRight size={14} style={{ transform: 'rotate(90deg)' }} />
          </div>
        </header>

        {/* Content */}
        <div className="content-area">
          <h1 className="content-title">Landing Pages</h1>

          <div className="card-container">
            {!data ? (
              <div className="empty-state">
                {!isGenerating ? (
                  <>
                    <h2 className="empty-title">Go ahead, create your first landing page</h2>
                    <button 
                      className="btn-create group relative overflow-visible" 
                      style={{ marginBottom: '40px' }} 
                      onClick={() => setIsGenerating(true)}
                    >
                      <span className="relative z-10">Create New Page</span>
                      {sparkleData && (
                        <div className="absolute -top-12 -right-12 w-24 h-24 pointer-events-none">
                          <Lottie animationData={sparkleData} loop={true} />
                        </div>
                      )}
                    </button>
                  </>
                ) : (
                  <div className="w-full max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <h2 className="empty-title mb-6">Describe your vision</h2>
                    <div className="relative bg-white border-2 border-primary/20 rounded-[24px] p-4 shadow-xl focus-within:border-primary transition-all">
                      <textarea 
                        className="w-full h-32 bg-transparent border-none outline-none text-slate-700 placeholder:text-slate-400 resize-none py-2 px-2"
                        placeholder="e.g. A modern landing page for a coffee shop with a dark theme and high-quality product images..."
                        autoFocus
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                      />
                      <div className="flex justify-between items-center mt-4 border-t border-slate-100 pt-4">
                        <button className="text-slate-400 font-bold text-sm px-4 py-2 hover:text-slate-600" onClick={() => setIsGenerating(false)}>Cancel</button>
                        <button 
                          className="bg-primary text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-primary/25 flex items-center gap-2 hover:scale-105 active:scale-95 disabled:opacity-50 transition-all"
                          onClick={handleGenerate}
                          disabled={loading || !prompt.trim()}
                        >
                          {loading ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                              Generating...
                            </>
                          ) : (
                            <>
                              <Sparkles size={18} fill="white" />
                              Generate Now
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                <div className="lottie-box">
                  {animationData && <Lottie animationData={animationData} loop={true} />}
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-auto bg-slate-50">
                <div className="sticky top-0 bg-white p-4 border-bottom flex justify-between items-center z-10">
                  <h2 className="font-bold">{data.projectName}</h2>
                  <button className="btn-upgrade" onClick={() => setData(null)}>New Page</button>
                </div>
                <WebsiteRenderer data={data} activePageId={activePageId} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
