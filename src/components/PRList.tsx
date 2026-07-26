"use client";

import { GitPullRequest, GitMerge, GitFork, MessageSquare, Clock } from "lucide-react";
import { timeAgo, type PR } from "@/lib/github";

const stateConfig: Record<string, { icon: React.ReactNode; label: string; border: string; text: string }> = {
  open: {
    icon: <GitPullRequest className="w-4 h-4" />,
    label: "OPEN",
    border: "border-pixel-green",
    text: "text-pixel-green",
  },
  closed: {
    icon: <GitFork className="w-4 h-4" />,
    label: "CLOSED",
    border: "border-pixel-red",
    text: "text-pixel-red",
  },
  merged: {
    icon: <GitMerge className="w-4 h-4" />,
    label: "MERGED",
    border: "border-pixel-purple",
    text: "text-pixel-purple",
  },
};

function getStateConfig(pr: PR) {
  if (pr.merged_at) return stateConfig.merged;
  return stateConfig[pr.state as "open" | "closed"] || stateConfig.open;
}

export default function PRList({ prs }: { prs: PR[] }) {
  const sorted = [...prs].sort(
    (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
  );

  return (
    <section id="prs" className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <span className="font-pixel text-xs text-pixel-yellow">{">>"} PULL REQUESTS</span>
          <div className="h-px flex-1 bg-pixel-border" />
          <span className="font-terminal text-pixel-muted text-lg">
            $ ls -la --sort=updated | head -{Math.min(sorted.length, 50)}
          </span>
        </div>

        <div className="space-y-3">
          {sorted.slice(0, 50).map((pr) => {
            const state = getStateConfig(pr);
            return (
              <a
                key={pr.html_url}
                href={pr.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className={`pixel-card flex items-start gap-4 cursor-pointer border-l-4 ${state.border} group`}
              >
                <div className={`${state.text} mt-1`}>{state.icon}</div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`font-pixel text-xs ${state.text}`}>
                      [{state.label}]
                    </span>
                    <span className="font-pixel text-xs text-pixel-muted">
                      #{pr.number}
                    </span>
                  </div>
                  <h3 className="font-terminal text-xl text-pixel-green group-hover:text-pixel-cyan transition-colors truncate">
                    {pr.title}
                  </h3>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <span className="font-terminal text-pixel-muted">
                      {pr.user.login}
                    </span>
                    <span className="flex items-center gap-1 text-pixel-muted font-terminal">
                      <Clock className="w-3 h-3" />
                      {timeAgo(pr.updated_at)}
                    </span>
                    {pr.additions != null && (
                      <>
                        <span className="font-terminal text-pixel-green">+{pr.additions}</span>
                        <span className="font-terminal text-pixel-red">-{pr.deletions}</span>
                        <span className="font-terminal text-pixel-muted">{pr.changed_files} files</span>
                      </>
                    )}
                    <span className="flex items-center gap-1 text-pixel-muted font-terminal">
                      <MessageSquare className="w-3 h-3" />
                      {pr.comments + pr.review_comments}
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {sorted.length === 0 && (
          <div className="pixel-card text-center py-16">
            <GitPullRequest className="w-12 h-12 text-pixel-muted/30 mx-auto mb-4" />
            <p className="font-terminal text-2xl text-pixel-muted">
              $ No pull requests found
            </p>
            <p className="font-terminal text-pixel-muted/50 mt-2">
              Search a repo above to see its PRs
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
