import { AlertCircle } from "lucide-react";
import { toUserFriendlyError } from "@/utils/errors";

interface ErrorAlertProps {
  title?: string;
  error: unknown;
  className?: string;
}

export function ErrorAlert({
  title = "Something went wrong",
  error,
  className = "",
}: ErrorAlertProps) {
  const message = toUserFriendlyError(error);

  return (
    <div
      className={`flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 ${className}`}
      role="alert"
    >
      <AlertCircle className="h-5 w-5 shrink-0 text-red-400 mt-0.5" />
      <div className="min-w-0">
        <p className="text-sm font-medium text-red-200">{title}</p>
        <p className="text-sm text-red-300/90 mt-1 leading-relaxed">{message}</p>
      </div>
    </div>
  );
}
