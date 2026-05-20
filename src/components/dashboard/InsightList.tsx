"use client";

import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, AlertTriangle, TrendingUp } from "lucide-react";

interface InsightListProps {
  title: string;
  items: string[];
  type: "positive" | "risk" | "growth";
}

const config = {
  positive: { icon: CheckCircle, color: "text-green-400" },
  risk: { icon: AlertTriangle, color: "text-red-400" },
  growth: { icon: TrendingUp, color: "text-blue-400" },
};

export function InsightList({ title, items, type }: InsightListProps) {
  const { icon: Icon, color } = config[type];

  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <Icon className={`h-4 w-4 ${color}`} />
      </CardHeader>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-start gap-2 text-sm text-neutral-300"
          >
            <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${color.replace("text-", "bg-")}`} />
            {item}
          </motion.li>
        ))}
      </ul>
    </Card>
  );
}
