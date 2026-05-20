"use client";

import { motion } from "framer-motion";
import type { AnalysisResult, Report } from "@/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { InsightList } from "@/components/dashboard/InsightList";
import { TrendChart } from "@/components/dashboard/TrendChart";
import {
  TrendingUp,
  Shield,
  Brain,
  BarChart2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface AnalysisMeta {
  source?: "gemini" | "demo" | "demo_quota_fallback";
  message?: string;
}

interface AnalysisResultsProps {
  report: Report;
  meta?: AnalysisMeta;
  onUploadAnother?: () => void;
}

export function AnalysisResults({
  report,
  meta,
  onUploadAnother,
}: AnalysisResultsProps) {
  const analysis = report.analysis;
  if (!analysis) return null;

  const sentimentVariant =
    analysis.sentiment === "Positive"
      ? "positive"
      : analysis.sentiment === "Negative"
        ? "negative"
        : "neutral";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 sm:space-y-8"
    >
      {meta?.source === "demo_quota_fallback" && meta.message && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
          {meta.message}
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 sm:p-5">
        <div className="flex items-start gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/20">
            <Sparkles className="h-5 w-5 text-blue-400" />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-blue-300/90 font-medium">
              AI analysis complete
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-white truncate">
              {report.companyName}
            </h2>
            <p className="text-xs text-neutral-500 truncate">{report.fileName}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <Badge variant={sentimentVariant}>{analysis.sentiment}</Badge>
          <Badge variant="accent">{analysis.confidence}% confidence</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Sentiment"
          value={analysis.sentiment}
          subtitle="Overall market outlook"
          icon={TrendingUp}
        />
        <MetricCard
          title="Risk Score"
          value={`${analysis.riskScore ?? "—"}/100`}
          subtitle="Lower is better"
          icon={Shield}
        />
        <MetricCard
          title="AI Confidence"
          value={`${analysis.confidence}%`}
          subtitle="Model certainty"
          icon={Brain}
        />
        <MetricCard
          title="Signals"
          value={analysis.positiveSignals.length + analysis.risks.length}
          subtitle="Positive + risk items"
          icon={BarChart2}
        />
      </div>

      <Card className="border-neutral-800">
        <h3 className="mb-3 text-sm font-medium text-neutral-400 uppercase tracking-wider">
          Executive Summary
        </h3>
        <p className="text-neutral-100 leading-relaxed text-sm sm:text-base">
          {analysis.summary}
        </p>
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

      {(analysis.managementConcerns.length > 0 ||
        analysis.investorInsights.length > 0) && (
        <div className="grid gap-4 sm:grid-cols-2">
          {analysis.managementConcerns.length > 0 && (
            <InsightList
              title="Investor Concerns"
              items={analysis.managementConcerns}
              type="risk"
            />
          )}
          {analysis.investorInsights.length > 0 && (
            <InsightList
              title="Investor Insights"
              items={analysis.investorInsights}
              type="growth"
            />
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <Link href="/dashboard" className="flex-1 sm:flex-none">
          <Button className="w-full sm:w-auto">View Full Dashboard</Button>
        </Link>
        {onUploadAnother && (
          <Button
            variant="outline"
            className="w-full sm:w-auto"
            onClick={onUploadAnother}
          >
            Analyze Another Report
          </Button>
        )}
      </div>
    </motion.div>
  );
}
