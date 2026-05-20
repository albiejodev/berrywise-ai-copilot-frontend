"use client";

import { useQuery } from "@tanstack/react-query";
import { getReports } from "@/services/api";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { InsightList } from "@/components/dashboard/InsightList";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  TrendingUp,
  Shield,
  Brain,
  BarChart2,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const { data: reports, isLoading } = useQuery({
    queryKey: ["reports"],
    queryFn: getReports,
  });

  const latest = reports?.[0];
  const analysis = latest?.analysis;

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-neutral-500" />
      </div>
    );
  }

  if (!latest || !analysis) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <BarChart2 className="mb-4 h-12 w-12 text-neutral-700" />
        <h1 className="text-2xl font-semibold text-white">Dashboard</h1>
        <p className="mt-2 max-w-md text-neutral-400">
          Upload a financial report to see AI-generated analysis, charts, and
          insights here.
        </p>
        <Link href="/dashboard/uploads" className="mt-6">
          <Button>Upload Your First Report</Button>
        </Link>
      </div>
    );
  }

  const sentimentVariant =
    analysis.sentiment === "Positive"
      ? "positive"
      : analysis.sentiment === "Negative"
        ? "negative"
        : "neutral";

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm text-neutral-500">Analysis for</p>
          <h1 className="text-xl sm:text-2xl font-bold text-white truncate">
            {latest.companyName}
          </h1>
          <p className="text-sm text-neutral-500 truncate">{latest.fileName}</p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <Badge variant={sentimentVariant}>{analysis.sentiment}</Badge>
          <Badge variant="accent">{analysis.confidence}% Confidence</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Sentiment"
          value={analysis.sentiment}
          subtitle="Overall market outlook"
          icon={TrendingUp}
          trend={
            analysis.sentiment === "Positive"
              ? "up"
              : analysis.sentiment === "Negative"
                ? "down"
                : "neutral"
          }
        />
        <MetricCard
          title="Risk Score"
          value={`${analysis.riskScore ?? "—"}/100`}
          subtitle="Lower is better"
          icon={Shield}
          trend={
            (analysis.riskScore ?? 50) < 40
              ? "up"
              : (analysis.riskScore ?? 50) > 60
                ? "down"
                : "neutral"
          }
        />
        <MetricCard
          title="AI Confidence"
          value={`${analysis.confidence}%`}
          subtitle="Model certainty score"
          icon={Brain}
        />
        <MetricCard
          title="Signals Found"
          value={
            analysis.positiveSignals.length + analysis.risks.length
          }
          subtitle="Positive + Risk signals"
          icon={BarChart2}
        />
      </div>

      <Card>
        <h3 className="mb-2 text-sm font-medium text-neutral-400">
          Executive Summary
        </h3>
        <p className="text-neutral-200 leading-relaxed">{analysis.summary}</p>
      </Card>

      {analysis.revenueTrend && analysis.profitTrend && (
        <div className="grid gap-4 lg:grid-cols-2">
          <TrendChart
            title="Revenue Trend ($M)"
            data={analysis.revenueTrend}
            color="#3b82f6"
          />
          <TrendChart
            title="Profit Trend ($M)"
            data={analysis.profitTrend}
            color="#22c55e"
          />
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        <InsightList
          title="Positive Signals"
          items={analysis.positiveSignals}
          type="positive"
        />
        <InsightList
          title="Risks"
          items={analysis.risks}
          type="risk"
        />
        <InsightList
          title="Growth Opportunities"
          items={analysis.growthOpportunities}
          type="growth"
        />
      </div>
    </div>
  );
}
