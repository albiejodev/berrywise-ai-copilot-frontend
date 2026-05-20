"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import {
  FileSearch,
  GitCompare,
  ShieldAlert,
  MessageSquare,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: FileSearch,
    title: "AI Report Analysis",
    description:
      "Upload earnings reports and get instant AI-generated summaries, signals, and risk analysis.",
  },
  {
    icon: GitCompare,
    title: "Earnings Comparison",
    description:
      "Compare quarter-over-quarter reports and discover what changed — revenue, costs, risks.",
  },
  {
    icon: ShieldAlert,
    title: "Risk Detection",
    description:
      "Automatically surface financial risks, management concerns, and investor red flags.",
  },
  {
    icon: MessageSquare,
    title: "AI Analyst Chat",
    description:
      "Ask questions about your reports and get contextual answers from an AI financial analyst.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Insights",
    description:
      "Interactive dashboards with revenue trends, sentiment scores, and confidence metrics.",
  },
];

export function FeatureGrid() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 sm:mb-16 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Everything you need for financial research
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-400 px-2">
            Bloomberg-lite intelligence powered by AI
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="min-w-0"
            >
              <Card className="h-full hover:bg-neutral-900/50">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-800">
                  <f.icon className="h-5 w-5 text-blue-400" />
                </div>
                <h3 className="mb-2 font-semibold text-white">{f.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {f.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
