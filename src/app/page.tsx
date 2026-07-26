"use client";

import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MetricsCards from "@/components/MetricsCards";
import RepoActivity from "@/components/RepoActivity";
import PRList from "@/components/PRList";
import Footer from "@/components/Footer";
import { fetchRepo, fetchPRs, computeMetrics, type PR, type RepoInfo, type PRMetrics } from "@/lib/github";

export default function Home() {
  const [repoName, setRepoName] = useState("facebook/react");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [prs, setPrs] = useState<PR[]>([]);
  const [repoInfo, setRepoInfo] = useState<RepoInfo | null>(null);
  const [metrics, setMetrics] = useState<PRMetrics>({
    total: 0, open: 0, merged: 0, closed: 0,
    avgAdditions: 0, avgDeletions: 0, avgChangedFiles: 0, totalComments: 0,
  });

  const loadRepo = useCallback(async (repo: string) => {
    setLoading(true);
    setError("");
    setRepoName(repo);

    try {
      const [info, pulls] = await Promise.all([
        fetchRepo(repo).catch(() => null),
        fetchPRs(repo, 1).catch(() => [] as PR[]),
      ]);

      if (!info && pulls.length === 0) {
        setError(`Repo "${repo}" not found or has no PRs`);
        setLoading(false);
        return;
      }

      setRepoInfo(info);
      setPrs(pulls);
      setMetrics(computeMetrics(pulls));

      // Fetch more pages if needed
      if (pulls.length === 100) {
        const page2 = await fetchPRs(repo, 2).catch(() => [] as PR[]);
        const all = [...pulls, ...page2];
        setPrs(all);
        setMetrics(computeMetrics(all));
      }
    } catch {
      setError("Failed to load repo data. Check the repo name and try again.");
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    loadRepo("facebook/react");
  }, [loadRepo]);

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero onSearch={loadRepo} />

      {loading ? (
        <div className="py-32 text-center">
          <div className="font-pixel text-pixel-green text-lg animate-blink mb-4">
            LOADING...
          </div>
          <div className="font-terminal text-pixel-muted">
            $ fetching PR data from GitHub API
          </div>
        </div>
      ) : error ? (
        <div className="py-32 text-center px-4">
          <div className="pixel-card max-w-lg mx-auto border-pixel-red">
            <p className="font-terminal text-2xl text-pixel-red mb-4">[ ERROR ]</p>
            <p className="font-terminal text-lg text-pixel-muted">{error}</p>
            <button
              onClick={() => loadRepo("facebook/react")}
              className="pixel-btn mt-6"
            >
              [ LOAD DEFAULT ]
            </button>
          </div>
        </div>
      ) : (
        <>
          <MetricsCards metrics={metrics} repoName={repoName} />
          <RepoActivity prs={prs} repoInfo={repoInfo} />
          <PRList prs={prs} />
        </>
      )}

      <Footer />
    </main>
  );
}
