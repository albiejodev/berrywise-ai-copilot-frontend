/**
 * Maps API / network / AI errors to short, user-friendly copy.
 * Never show raw JSON, stack traces, or Google SDK messages in the UI.
 */
export function toUserFriendlyError(error: unknown): string {
  const raw =
    error instanceof Error
      ? error.message
      : typeof error === "string"
        ? error
        : "Something went wrong. Please try again.";

  const lower = raw.toLowerCase();

  // Gemini / Google AI quota & rate limits
  if (
    lower.includes("429") ||
    lower.includes("quota") ||
    lower.includes("rate limit") ||
    lower.includes("too many requests") ||
    lower.includes("resource exhausted")
  ) {
    return "Our AI service is temporarily busy (usage limit reached). Please wait a minute and try again.";
  }

  // Other Google / Gemini API failures
  if (
    lower.includes("googlegenerativeai") ||
    lower.includes("generativelanguage") ||
    lower.includes("gemini analysis failed") ||
    lower.includes("ai service")
  ) {
    return "We couldn't run the AI analysis right now. Please try again in a few moments.";
  }

  // PDF & file issues
  if (lower.includes("invalid pdf") || lower.includes("pdf structure")) {
    return "This file doesn't look like a valid PDF. Export a real PDF from Word/Google Docs or use our sample report.";
  }
  if (lower.includes("not enough text") || lower.includes("no text could be extracted")) {
    return "We couldn't read text from this PDF. Use a document with selectable text, not a scanned image.";
  }
  if (lower.includes("only pdf")) {
    return "Please upload a PDF file for this analysis.";
  }
  if (lower.includes("10mb") || lower.includes("file too large")) {
    return "File is too large. Maximum size is 10 MB.";
  }
  if (lower.includes("no file") || lower.includes("no pdf")) {
    return "Please choose a file to upload.";
  }

  // Network / server
  if (lower.includes("failed to fetch") || lower.includes("network")) {
    return "Can't reach the server. Make sure the backend is running on port 4000.";
  }
  if (lower.includes("route not found")) {
    return "Service unavailable. Restart the backend and refresh this page.";
  }

  // Already friendly short messages from our API (pass through)
  const looksTechnical =
    raw.length > 160 ||
    raw.includes("{") ||
    raw.includes("```") ||
    raw.includes("https://") ||
    raw.includes("v1beta") ||
    raw.includes("generate_content");

  if (looksTechnical) {
    return "Something went wrong while processing your request. Please try again.";
  }

  return raw;
}
