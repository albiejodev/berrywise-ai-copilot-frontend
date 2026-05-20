"use client";

import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
}

export function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend = "neutral",
}: MetricCardProps) {
  const trendColors = {
    up: "text-green-400",
    down: "text-red-400",
    neutral: "text-neutral-400",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="h-full min-h-[148px] w-full"
    >
      <Card className="flex h-full min-h-[148px] flex-col">
        <CardHeader className="mb-0 shrink-0">
          <CardTitle>{title}</CardTitle>
          <Icon className="h-4 w-4 shrink-0 text-neutral-600" />
        </CardHeader>

        <div className="mt-4 flex flex-1 flex-col">
          <p className="text-xl sm:text-2xl font-semibold leading-tight text-white break-words">
            {value}
          </p>
          <p
            className={cn(
              "mt-3 h-4 text-xs leading-4",
              subtitle ? trendColors[trend] : "invisible"
            )}
            aria-hidden={!subtitle}
          >
            {subtitle ?? "\u00A0"}
          </p>
        </div>
      </Card>
    </motion.div>
  );
}
