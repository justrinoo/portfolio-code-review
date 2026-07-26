"use client";

import { useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from "recharts";
import type { PR, RepoInfo } from "@/lib/github";

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getDate()}/${d.getMonth() + 1}`;
}

export default function RepoActivity({
  prs,
  repoInfo,
}: {
  prs: PR[];
  repoInfo: RepoInfo | null;
}) {
  const activityData = useMemo(() => {
    const dayMap = new Map<string, { opened: number; merged: number; closed: number }>();

    for (const pr of prs) {
      const created = pr.created_at.split("T")[0];
      const c = dayMap.get(created) || { opened: 0, merged: 0, closed: 0 };
      c.opened++;
      dayMap.set(created, c);

      if (pr.merged_at) {
        const merged = pr.merged_at.split("T")[0];
        const m = dayMap.get(merged) || { opened: 0, merged: 0, closed: 0 };
        m.merged++;
        dayMap.set(merged, m);
      }

      if (pr.closed_at && !pr.merged_at) {
        const closed = pr.closed_at.split("T")[0];
        const cl = dayMap.get(closed) || { opened: 0, merged: 0, closed: 0 };
        cl.closed++;
        dayMap.set(closed, cl);
      }
    }

    return Array.from(dayMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-30)
      .map(([date, d]) => ({
        date: formatDate(date),
        Opened: d.opened,
        Merged: d.merged,
        Closed: d.closed,
      }));
  }, [prs]);

  const stateColors = {
    open: prs.filter((p) => p.state === "open").length,
    merged: prs.filter((p) => p.merged_at).length,
    closed: prs.filter((p) => p.state === "closed" && !p.merged_at).length,
  };

  return (
    <section id="activity" className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <span className="font-pixel text-xs text-pixel-cyan">{">>"} ACTIVITY</span>
          <div className="h-px flex-1 bg-pixel-border" />
          {repoInfo && (
            <span className="font-terminal text-pixel-muted text-lg">
              {repoInfo.stargazers_count.toLocaleString()} ★ {repoInfo.forks_count.toLocaleString()} forks
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="pixel-card text-center">
            <div className="font-pixel text-xs text-pixel-green mb-2">OPENED</div>
            <div className="font-pixel text-3xl text-pixel-green text-glow-green">
              {stateColors.open}
            </div>
          </div>
          <div className="pixel-card text-center">
            <div className="font-pixel text-xs text-pixel-purple mb-2">MERGED</div>
            <div className="font-pixel text-3xl text-pixel-purple text-glow-purple">
              {stateColors.merged}
            </div>
          </div>
          <div className="pixel-card text-center">
            <div className="font-pixel text-xs text-pixel-red mb-2">CLOSED</div>
            <div className="font-pixel text-3xl text-pixel-red">
              {stateColors.closed}
            </div>
          </div>
        </div>

        <div className="pixel-card">
          <div className="font-terminal text-pixel-muted text-lg mb-4">
            $ PR_ACTIVITY --last-30-days
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
              <XAxis
                dataKey="date"
                stroke="#6b7280"
                tick={{ fontFamily: "VT323", fontSize: 12 }}
                interval={2}
              />
              <YAxis
                stroke="#6b7280"
                tick={{ fontFamily: "VT323", fontSize: 14 }}
                allowDecimals={false}
                width={30}
              />
              <Tooltip
                contentStyle={{
                  background: "#1a1a2e",
                  border: "2px solid #00ff41",
                  borderRadius: 0,
                  fontFamily: "VT323",
                  fontSize: 16,
                }}
                labelStyle={{ color: "#00ff41" }}
              />
              <Legend
                wrapperStyle={{ fontFamily: "VT323", fontSize: 14 }}
              />
              <Bar dataKey="Opened" fill="#00ff41" radius={[2, 2, 0, 0]} />
              <Bar dataKey="Merged" fill="#b026ff" radius={[2, 2, 0, 0]} />
              <Bar dataKey="Closed" fill="#ff3355" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
