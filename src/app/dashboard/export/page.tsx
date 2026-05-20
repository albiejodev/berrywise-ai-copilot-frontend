"use client";

import { useQuery } from "@tanstack/react-query";
import { getReports, getExportUrl } from "@/services/api";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, Loader2 } from "lucide-react";

export default function ExportPage() {
  const { data: reports, isLoading } = useQuery({
    queryKey: ["reports"],
    queryFn: getReports,
  });

  return (
    <div className="w-full max-w-2xl lg:max-w-3xl space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-white">Export Analysis</h1>
        <p className="mt-1 text-neutral-400">
          Download your AI analysis as markdown reports
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-neutral-500" />
        </div>
      ) : !reports?.length ? (
        <Card className="text-center py-12">
          <FileText className="mx-auto mb-3 h-10 w-10 text-neutral-700" />
          <p className="text-neutral-400">No reports to export yet</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {reports.map((report) => (
            <Card
              key={report._id}
              className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <p className="font-medium text-white truncate">
                  {report.companyName}
                </p>
                <p className="text-sm text-neutral-500 truncate">
                  {report.fileName}
                </p>
                {report.analysis && (
                  <p className="mt-1 text-xs text-neutral-600">
                    {report.analysis.sentiment} · {report.analysis.confidence}%
                    confidence
                  </p>
                )}
              </div>
              {report.analysis ? (
                <a
                  href={getExportUrl(report._id)}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 w-full sm:w-auto"
                >
                  <Button
                    variant="secondary"
                    size="sm"
                    className="gap-2 w-full sm:w-auto"
                  >
                    <Download className="h-4 w-4" />
                    Export MD
                  </Button>
                </a>
              ) : (
                <span className="text-xs text-neutral-600 shrink-0">
                  No analysis
                </span>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
