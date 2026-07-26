"use client";

import { GitPullRequest, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer>
      <div className="pixel-divider" />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <GitPullRequest className="w-5 h-5 text-pixel-green" />
            <span className="font-pixel text-xs text-pixel-green tracking-wider">
              CODE REVIEW DASHBOARD
            </span>
          </div>

          <p className="font-terminal text-pixel-muted text-center">
            Built with Next.js 14 + Tailwind + Recharts + GitHub API
          </p>

          <div className="flex items-center gap-2">
            <span className="font-pixel text-xs text-pixel-green animate-blink">●</span>
            <span className="font-terminal text-pixel-muted text-sm">[ SYSTEM ONLINE ]</span>
            <a
              href="https://github.com/justrinoo/portfolio-code-review"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 text-pixel-muted hover:text-pixel-green transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
