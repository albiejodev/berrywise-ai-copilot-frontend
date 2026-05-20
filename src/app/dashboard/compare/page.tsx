"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { compareReports } from "@/services/api";
import type { ComparisonResult } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GitCompare, Loader2, AlertTriangle } from "lucide-react";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { motion } from "framer-motion";

export default function ComparePage() {
  const [companyName, setCompanyName] = useState("");
  const [oldFile, setOldFile] = useState<File | null>(null);
  const [newFile, setNewFile] = useState<File | null>(null);

  const mutation = useMutation({
    mutationFn: () =>
      compareReports(oldFile!, newFile!, companyName || "Company"),
  });

  const result = mutation.data as ComparisonResult | undefined;

  return (
    <div className="w-full max-w-3xl lg:max-w-4xl space-y-6 sm:space-y-8">
      <div>
        <div className="flex items-center gap-2 min-w-0">
          <GitCompare className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 text-blue-400" />
          <h1 className="text-xl sm:text-2xl font-bold text-white">What Changed?</h1>
        </div>
        <p className="mt-1 text-neutral-400">
          Compare previous vs current quarter reports with AI
        </p>
      </div>

      <Input
        placeholder="Company name"
        value={companyName}
        onChange={(e) => setCompanyName(e.target.value)}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <p className="mb-3 text-sm font-medium text-neutral-400">
            Previous Quarter
          </p>
          <input
            type="file"
            accept=".pdf,.txt,.md"
            onChange={(e) => setOldFile(e.target.files?.[0] || null)}
            className="text-sm text-neutral-400 w-full"
          />
          {oldFile && (
            <p className="mt-2 text-xs text-green-400">{oldFile.name}</p>
          )}
        </Card>
        <Card>
          <p className="mb-3 text-sm font-medium text-neutral-400">
            Current Quarter
          </p>
          <input
            type="file"
            accept=".pdf,.txt,.md"
            onChange={(e) => setNewFile(e.target.files?.[0] || null)}
            className="text-sm text-neutral-400 w-full"
          />
          {newFile && (
            <p className="mt-2 text-xs text-green-400">{newFile.name}</p>
          )}
        </Card>
      </div>

      <Button
        onClick={() => mutation.mutate()}
        disabled={!oldFile || !newFile || mutation.isPending}
        className="w-full"
      >
        {mutation.isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Comparing reports...
          </>
        ) : (
          "Compare Reports"
        )}
      </Button>

      {mutation.isError && (
        <ErrorAlert title="Comparison failed" error={mutation.error} />
      )}

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Card>
            <h3 className="mb-2 text-sm text-neutral-400">Summary</h3>
            <p className="text-neutral-200">{result.summary}</p>
          </Card>

          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
            {[
              { label: "Revenue", value: result.revenueDifference },
              { label: "EBITDA", value: result.ebitdaChanges },
              { label: "Costs", value: result.costIncrease },
              { label: "Hiring", value: result.hiringChanges },
              { label: "Growth", value: result.growthSlowdown },
            ].map((item) => (
              <Card key={item.label} className="min-w-0">
                <p className="text-xs text-neutral-500 mb-1">{item.label}</p>
                <p className="text-sm text-neutral-200 break-words">{item.value}</p>
              </Card>
            ))}
          </div>

          {result.newRisks.length > 0 && (
            <Card>
              <div className="mb-3 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-400" />
                <h3 className="text-sm font-medium text-neutral-400">
                  New Risks
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {result.newRisks.map((r, i) => (
                  <Badge key={i} variant="warning">
                    {r}
                  </Badge>
                ))}
              </div>
            </Card>
          )}

          {result.managementChanges.length > 0 && (
            <Card>
              <h3 className="mb-3 text-sm font-medium text-neutral-400">
                Management Changes
              </h3>
              <ul className="space-y-2">
                {result.managementChanges.map((m, i) => (
                  <li key={i} className="text-sm text-neutral-300">
                    • {m}
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </motion.div>
      )}
    </div>
  );
}
