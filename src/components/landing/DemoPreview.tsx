"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, AlertTriangle, Brain } from "lucide-react";

export function DemoPreview() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 sm:mb-12 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            See it in action
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-400">
            AI analysis dashboard preview
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass glow rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 overflow-hidden"
        >
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs text-neutral-500 uppercase tracking-wider">
                Analysis for
              </p>
              <h3 className="text-lg sm:text-xl font-semibold text-white truncate">
                Acme Corp — Q4 2024
              </h3>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <Badge variant="positive">Positive</Badge>
              <Badge variant="accent">87% Confidence</Badge>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4 min-w-0 lg:col-span-2">
              <p className="text-sm text-neutral-300 leading-relaxed">
                Acme Corp delivered solid quarterly results with revenue growth
                outpacing sector averages. Operating margin expanded 180bps to
                24.3% while free cash flow increased 22%.
              </p>
              <div className="mt-4 flex h-20 sm:h-24 items-end gap-1.5 sm:gap-2">
                {[40, 55, 48, 70, 65, 80].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 min-w-0 rounded-t bg-blue-500/30"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-3 min-w-0">
              {[
                {
                  icon: TrendingUp,
                  label: "Revenue Growth",
                  value: "+12% YoY",
                  color: "text-green-400",
                },
                {
                  icon: AlertTriangle,
                  label: "Risk Score",
                  value: "32 / 100",
                  color: "text-amber-400",
                },
                {
                  icon: Brain,
                  label: "AI Confidence",
                  value: "87%",
                  color: "text-blue-400",
                },
              ].map((m) => (
                <div
                  key={m.label}
                  className="flex items-center gap-3 rounded-xl border border-neutral-800 bg-neutral-950 p-3 min-w-0"
                >
                  <m.icon className={`h-4 w-4 shrink-0 ${m.color}`} />
                  <div className="min-w-0">
                    <p className="text-xs text-neutral-500">{m.label}</p>
                    <p className={`text-sm font-medium truncate ${m.color}`}>
                      {m.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
