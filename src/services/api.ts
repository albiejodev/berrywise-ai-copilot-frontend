import type { Report, ComparisonResult, ChatMessage, AnalysisResult } from "@/types";
import { toUserFriendlyError } from "@/utils/errors";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, options);
  } catch {
    throw new Error("Failed to fetch");
  }

  let json: { success?: boolean; error?: string; data?: T };
  try {
    json = await res.json();
  } catch {
    throw new Error(res.ok ? "Invalid server response" : "Request failed");
  }

  if (!res.ok) {
    throw new Error(json.error || "Request failed");
  }

  return json.data as T;
}

/** Wrap any API call error for UI display */
export async function safeRequest<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  try {
    return await request<T>(path, options);
  } catch (error) {
    throw new Error(toUserFriendlyError(error));
  }
}

export interface AnalysisMeta {
  source: "gemini" | "demo" | "demo_quota_fallback";
  message?: string;
}

export interface AnalyzePdfResponse {
  report: Report;
  analysis: AnalysisResult;
  meta?: AnalysisMeta;
}

export async function analyzePdfReport(
  file: File,
  companyName: string
): Promise<AnalyzePdfResponse> {
  const form = new FormData();
  form.append("file", file);
  form.append("companyName", companyName);
  return safeRequest<AnalyzePdfResponse>("/api/reports/analyze", {
    method: "POST",
    body: form,
  });
}

export async function uploadReport(
  file: File,
  companyName: string
): Promise<Report> {
  const form = new FormData();
  form.append("file", file);
  form.append("companyName", companyName);
  return safeRequest<Report>("/api/reports/upload", {
    method: "POST",
    body: form,
  });
}

export async function getReports(): Promise<Report[]> {
  return safeRequest<Report[]>("/api/reports");
}

export async function getReport(id: string): Promise<Report> {
  return safeRequest<Report>(`/api/reports/${id}`);
}

export async function compareReports(
  oldFile: File,
  newFile: File,
  companyName: string
): Promise<ComparisonResult> {
  const form = new FormData();
  form.append("oldReport", oldFile);
  form.append("newReport", newFile);
  form.append("companyName", companyName);
  return safeRequest<ComparisonResult>("/api/reports/compare", {
    method: "POST",
    body: form,
  });
}

export async function sendChatMessage(
  reportId: string,
  message: string
): Promise<{ role: string; content: string }> {
  return safeRequest("/api/chat/message", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ reportId, message }),
  });
}

export async function getChatHistory(reportId: string): Promise<ChatMessage[]> {
  return safeRequest<ChatMessage[]>(`/api/chat/${reportId}`);
}

export function getExportUrl(reportId: string): string {
  return `${API_URL}/api/reports/${reportId}/export`;
}
