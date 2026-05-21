"use client";
export const dynamic = "force-dynamic";

import { useState, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { analyzePdfReport, uploadReport } from "@/services/api";
import type { Report } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { AnalysisResults } from "@/components/dashboard/AnalysisResults";
import { Upload, FileText, Loader2, FileType } from "lucide-react";
import { ErrorAlert } from "@/components/ui/ErrorAlert";

type AnalysisPhase = "extracting" | "analyzing" | "saving";

const PHASE_LABELS: Record<AnalysisPhase, string> = {
  extracting: "Extracting text from PDF…",
  analyzing: "Gemini AI is analyzing your report…",
  saving: "Saving insights…",
};

export default function UploadsPage() {
  const [companyName, setCompanyName] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [phase, setPhase] = useState<AnalysisPhase>("extracting");
  const [result, setResult] = useState<Report | null>(null);
  const [analysisMeta, setAnalysisMeta] = useState<
    import("@/services/api").AnalysisMeta | undefined
  >();
  const fileRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({ file, name }: { file: File; name: string }) => {
      const isPdf =
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf");

      setPhase("extracting");
      await new Promise((r) => setTimeout(r, 400));

      setPhase("analyzing");

      if (isPdf) {
        const data = await analyzePdfReport(file, name);
        setPhase("saving");
        setAnalysisMeta(data.meta);
        return data.report;
      }

      const report = await uploadReport(file, name);
      setPhase("saving");
      return report;
    },
    onSuccess: (report) => {
      queryClient.invalidateQueries({ queryKey: ["reports"] });
      setResult(report);
    },
    onError: () => setAnalysisMeta(undefined),
  });

  const handleFile = (file: File) => {
    const name = companyName.trim() || file.name.replace(/\.[^.]+$/, "");
    setResult(null);
    setPhase("extracting");
    mutation.mutate({ file, name });
  };

  const resetUpload = () => {
    setResult(null);
    setAnalysisMeta(undefined);
    mutation.reset();
    if (fileRef.current) fileRef.current.value = "";
  };

  if (result?.analysis) {
    return (
      <div className="w-full">
        <AnalysisResults
          report={result}
          meta={analysisMeta}
          onUploadAnother={resetUpload}
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl lg:max-w-4xl space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-white">
          Upload Report
        </h1>
        <p className="mt-1 text-neutral-400 text-sm sm:text-base">
          Upload a PDF earnings report for AI-powered analysis via Google Gemini
        </p>
      </div>

      <div>
        <label className="mb-2 block text-sm text-neutral-400">
          Company Name
        </label>
        <Input
          placeholder="e.g. Apple Inc, Tesla, Microsoft"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          disabled={mutation.isPending}
        />
      </div>

      <Card
        className={`cursor-pointer border-dashed transition-colors ${
          dragOver ? "border-blue-500 bg-blue-500/5" : "border-neutral-700"
        } ${mutation.isPending ? "pointer-events-none opacity-80" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const file = e.dataTransfer.files[0];
          if (file) handleFile(file);
        }}
        onClick={() => !mutation.isPending && fileRef.current?.click()}
      >
        <input
          ref={fileRef}
          type="file"
          accept=".pdf,application/pdf,.txt,.md"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />

        <div className="flex flex-col items-center gap-4 p-8 sm:p-12 text-center">
          {mutation.isPending ? (
            <>
              <Loader2 className="h-12 w-12 animate-spin text-blue-400" />
              <div>
                <p className="text-white font-medium">
                  {PHASE_LABELS[phase]}
                </p>
                <p className="mt-2 text-xs text-neutral-500 max-w-xs">
                  This may take 15–30 seconds depending on report length
                </p>
              </div>
              <div className="flex gap-2 mt-2">
                {(["extracting", "analyzing", "saving"] as AnalysisPhase[]).map(
                  (p, i) => (
                    <div
                      key={p}
                      className={`h-1.5 w-8 rounded-full transition-colors ${
                        phase === p ||
                        (["extracting", "analyzing", "saving"].indexOf(phase) >
                          i)
                          ? "bg-blue-500"
                          : "bg-neutral-800"
                      }`}
                    />
                  )
                )}
              </div>
            </>
          ) : (
            <>
              <Upload className="h-12 w-12 text-neutral-600" />
              <div>
                <p className="text-white font-medium">
                  Drop your PDF here or click to browse
                </p>
                <p className="mt-2 text-sm text-neutral-500">
                  PDF recommended for full Gemini analysis · TXT/MD also supported
                </p>
              </div>
            </>
          )}
        </div>
      </Card>

      {mutation.isError && (
        <ErrorAlert title="Analysis failed" error={mutation.error} />
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <Card className="flex items-start gap-3 p-4">
          <FileType className="h-5 w-5 shrink-0 text-blue-400" />
          <div>
            <p className="text-sm font-medium text-white">PDF Analysis</p>
            <p className="text-xs text-neutral-500 mt-1">
              Powered by Google Gemini AI
            </p>
          </div>
        </Card>
        <Card className="flex items-start gap-3 p-4">
          <FileText className="h-5 w-5 shrink-0 text-neutral-400" />
          <div>
            <p className="text-sm font-medium text-white">Sample report</p>
            <p className="text-xs text-neutral-500 mt-1">
              Download{" "}
              <a
                href="/sample-earnings-report.pdf"
                className="text-blue-400 hover:underline"
                download
              >
                sample-earnings-report.pdf
              </a>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}


