"use client";

import { GitPullRequest, Menu, X, Code2 } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 px-4 py-4 transition-all duration-300 bg-pixel-dark/80 backdrop-blur-sm border-b border-pixel-border/50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <Code2 className="w-6 h-6 text-pixel-green group-hover:animate-spin" />
          <span className="font-pixel text-pixel-green text-xs tracking-wider">
            CODE REVIEW
          </span>
          <span className="font-terminal text-pixel-muted text-sm hidden sm:inline">
            / dashboard
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="#dashboard" className="font-terminal text-lg text-pixel-muted hover:text-pixel-green transition-colors">$ dashboard</a>
          <a href="#activity" className="font-terminal text-lg text-pixel-muted hover:text-pixel-green transition-colors">$ activity</a>
          <a href="#prs" className="font-terminal text-lg text-pixel-muted hover:text-pixel-green transition-colors">$ prs</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            <GitPullRequest className="w-5 h-5 text-pixel-muted hover:text-pixel-green transition-colors" />
          </a>
        </div>

        <button className="md:hidden text-pixel-green" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden mt-4 p-4 pixel-card animate-pixel-fade flex flex-col gap-4">
          <a href="#dashboard" onClick={() => setOpen(false)} className="font-terminal text-lg text-pixel-green">$ dashboard</a>
          <a href="#activity" onClick={() => setOpen(false)} className="font-terminal text-lg text-pixel-green">$ activity</a>
          <a href="#prs" onClick={() => setOpen(false)} className="font-terminal text-lg text-pixel-green">$ prs</a>
        </div>
      )}
    </nav>
  );
}
