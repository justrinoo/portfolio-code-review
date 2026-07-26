"use client";

import { GitPullRequest, GitMerge, GitFork, MessageSquare, FileDigit, Code2 } from "lucide-react";
import type { PRMetrics } from "@/lib/github";

interface MetricCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color: "green" | "cyan" | "purple" | "yellow" | "blue" | "orange" | "red";
}

const colorMap = {
  green: { border: "pixel-border-green", text: "text-pixel-green", glow: "text-glow-green" },
  cyan: { border: "pixel-border-cyan", text: "text-pixel-cyan", glow: "text-glow-cyan" },
  purple: { border: "pixel-border border-pixel-purple", text: "text-pixel-purple", glow: "text-glow-purple" },
  yellow: { border: "pixel-border border-pixel-yellow", text: "text-pixel-yellow", glow: "" },
  blue: { border: "pixel-border border-pixel-blue", text: "text-pixel-blue", glow: "text-glow-blue" },
  orange: { border: "pixel-border border-pixel-orange", text: "text-pixel-orange", glow: "text-glow-orange" },
  red: { border: "pixel-border-red", text: "text-pixel-red", glow: "" },
};

function MetricCard({ label, value, icon, color }: MetricCardProps) {
  const c = colorMap[color];
  return (
    <div className={`pixel-card ${c.border} flex items-center gap-4`}>
      <div className={`${c.text}`}>{icon}</div>
      <div>
        <div className={`font-pixel text-xs ${c.text} mb-1`}>{label}</div>
        <div className={`font-pixel text-xl md:text-2xl ${c.glow || c.text}`}>{value}</div>
      </div>
    </div>
  );
}

export default function MetricsCards({ metrics, repoName }: { metrics: PRMetrics; repoName: string }) {
  return (
    <section id="dashboard" className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <span className="font-pixel text-xs text-pixel-green">{">>"} METRICS</span>
          <div className="h-px flex-1 bg-pixel-border" />
          <span className="font-terminal text-pixel-muted text-lg">{repoName}</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <MetricCard label="TOTAL PRs" value={metrics.total} icon={<GitPullRequest className="w-6 h-6" />} color="cyan" />
          <MetricCard label="OPEN" value={metrics.open} icon={<Code2 className="w-6 h-6" />} color="green" />
          <MetricCard label="MERGED" value={metrics.merged} icon={<GitMerge className="w-6 h-6" />} color="purple" />
          <MetricCard label="CLOSED" value={metrics.closed} icon={<GitFork className="w-6 h-6" />} color="red" />
          <MetricCard label="AVG ADDITIONS" value={`+${metrics.avgAdditions}`} icon={<FileDigit className="w-6 h-6" />} color="green" />
          <MetricCard label="AVG DELETIONS" value={`-${metrics.avgDeletions}`} icon={<FileDigit className="w-6 h-6" />} color="red" />
          <MetricCard label="AVG FILES" value={metrics.avgChangedFiles} icon={<Code2 className="w-6 h-6" />} color="yellow" />
          <MetricCard label="TOTAL COMMENTS" value={metrics.totalComments} icon={<MessageSquare className="w-6 h-6" />} color="orange" />
        </div>
      </div>
    </section>
  );
}
