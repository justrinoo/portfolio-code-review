"use client";

import { useState, useEffect } from "react";
import { Search, GitPullRequest } from "lucide-react";
import { DEFAULT_REPOS, fetchRepo, type RepoInfo } from "@/lib/github";

export default function Hero({ onSearch }: { onSearch: (repo: string) => void }) {
  const [input, setInput] = useState("");
  const [featured, setFeatured] = useState<RepoInfo[]>([]);

  useEffect(() => {
    Promise.all(DEFAULT_REPOS.map((r) => fetchRepo(r).catch(() => null))).then(
      (results) => setFeatured(results.filter(Boolean) as RepoInfo[])
    );
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const repo = input.trim() || "facebook/react";
    onSearch(repo);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 pixel-grid-bg relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-pixel-green/30 rounded-sm animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
              opacity: 0.2 + Math.random() * 0.3,
            }}
          />
        ))}
        {[...Array(10)].map((_, i) => (
          <div
            key={`c-${i}`}
            className="absolute w-1 h-1 bg-pixel-cyan/20 rounded-sm animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
              opacity: 0.1 + Math.random() * 0.3,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl w-full text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 pixel-border-green rounded-none mb-8 animate-pixel-fade">
          <div className="w-2 h-2 bg-pixel-green animate-blink rounded-none" />
          <span className="font-terminal text-pixel-green text-lg tracking-wider">LIVE CODE ANALYSIS</span>
        </div>

        <h1 className="font-pixel text-3xl md:text-5xl text-pixel-green mb-6 leading-relaxed animate-glow-pulse">
          CODE REVIEW
          <br />
          <span className="text-pixel-cyan">DASHBOARD</span>
        </h1>

        <p className="font-terminal text-xl md:text-2xl text-pixel-muted mb-8">
          {">"} Real-time PR metrics, code quality stats & team analytics
          <br />
          <span className="text-pixel-muted/60">
            $ powered_by = [&quot;GitHub API&quot;, &quot;Recharts&quot;, &quot;Next.js 14&quot;]
          </span>
        </p>

        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pixel-muted" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="owner/repo (e.g. facebook/react)"
              className="pixel-input pl-12"
            />
          </div>
          <button type="submit" className="pixel-btn whitespace-nowrap">
            [ ANALYZE ]
          </button>
        </form>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {featured.map((repo) => (
            <button
              key={repo.full_name}
              onClick={() => onSearch(repo.full_name)}
              className="px-4 py-2 pixel-btn-sm flex items-center gap-2 text-sm"
            >
              <GitPullRequest className="w-4 h-4" />
              {repo.full_name}
            </button>
          ))}
        </div>

        <p className="font-terminal text-pixel-muted/40 text-sm">
          $ type a repo above or click a featured repo to start
        </p>
      </div>
    </section>
  );
}
