"use client";

import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { getReports, sendChatMessage, getChatHistory } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Send, Loader2, Bot, User } from "lucide-react";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import ReactMarkdown from "react-markdown";

const SUGGESTIONS = [
  "Why did margins drop?",
  "What are the major risks?",
  "Should investors worry?",
  "What growth opportunities exist?",
];

export default function ChatPage() {
  const [reportId, setReportId] = useState("");
  const [message, setMessage] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const { data: reports } = useQuery({
    queryKey: ["reports"],
    queryFn: getReports,
  });

  const { data: history, refetch } = useQuery({
    queryKey: ["chat", reportId],
    queryFn: () => getChatHistory(reportId),
    enabled: !!reportId,
  });

  const mutation = useMutation({
    mutationFn: (msg: string) => sendChatMessage(reportId, msg),
    onSuccess: () => {
      setMessage("");
      refetch();
    },
  });

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history, mutation.isPending]);

  useEffect(() => {
    if (reports?.[0] && !reportId) {
      setReportId(reports[0]._id);
    }
  }, [reports, reportId]);

  const handleSend = (msg?: string) => {
    const text = msg || message;
    if (!text.trim() || !reportId) return;
    mutation.mutate(text);
  };

  return (
    <div className="flex flex-col lg:h-[calc(100vh-4rem)]">
      <div className="mb-4 sm:mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between shrink-0">
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-bold text-white">
            AI Analyst Chat
          </h1>
          <p className="text-neutral-400 text-sm">
            Chat with your financial reports
          </p>
        </div>
        {reports && reports.length > 0 && (
          <select
            value={reportId}
            onChange={(e) => setReportId(e.target.value)}
            className="w-full sm:w-auto sm:min-w-[220px] rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-2.5 text-sm text-white"
          >
            {reports.map((r) => (
              <option key={r._id} value={r._id}>
                {r.companyName}
              </option>
            ))}
          </select>
        )}
      </div>

      {!reportId ? (
        <Card className="flex flex-1 items-center justify-center min-h-[240px]">
          <p className="text-neutral-400 text-sm sm:text-base px-4 text-center">
            Upload a report first to start chatting
          </p>
        </Card>
      ) : (
        <div className="flex flex-1 flex-col min-h-[420px] lg:min-h-0">
          <div className="flex-1 min-h-0 overflow-y-auto space-y-4 pr-1">
            {(!history || history.length === 0) && (
              <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleSend(s)}
                    className="rounded-lg border border-neutral-800 bg-neutral-950 px-4 py-3 text-left text-sm text-neutral-300 hover:border-neutral-600 hover:text-white transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {history?.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2 sm:gap-3 w-full ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10">
                    <Bot className="h-4 w-4 text-blue-400" />
                  </div>
                )}
                <div
                  className={`rounded-xl px-4 py-3 text-sm break-words ${
                    msg.role === "user"
                      ? "max-w-[85%] sm:max-w-[70%] bg-white text-black"
                      : "max-w-[calc(100%-2.5rem)] sm:max-w-[85%] border border-neutral-800 bg-neutral-950 text-neutral-200"
                  }`}
                >
                  {msg.role === "assistant" ? (
                    <div className="prose prose-invert prose-sm max-w-none [&_*]:break-words">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  ) : (
                    msg.content
                  )}
                </div>
                {msg.role === "user" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-800">
                    <User className="h-4 w-4 text-neutral-400" />
                  </div>
                )}
              </div>
            ))}

            {mutation.isPending && (
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10">
                  <Loader2 className="h-4 w-4 animate-spin text-blue-400" />
                </div>
                <div className="rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-sm text-neutral-500">
                  Analyzing...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {mutation.isError && (
            <ErrorAlert
              title="Message failed"
              error={mutation.error}
              className="mt-2"
            />
          )}

          <div className="mt-4 flex gap-2 shrink-0 border-t border-neutral-800/50 pt-4">
            <Input
              placeholder="Ask about margins, risks, growth..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={mutation.isPending}
              className="min-w-0 flex-1"
            />
            <Button
              onClick={() => handleSend()}
              disabled={mutation.isPending || !message.trim()}
              className="shrink-0"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
