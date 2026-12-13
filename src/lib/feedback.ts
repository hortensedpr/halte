export type Feedback =
  | { kind: "message"; rating: "up" | "down" }
  | { kind: "session"; score: number; comment?: string }
  | { kind: "exercise"; exercise: string; before: number; after: number };

export function sendFeedback(f: Feedback): void {
  try {
    const body = JSON.stringify(f);
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/feedback", new Blob([body], { type: "application/json" }));
    } else {
      void fetch("/api/feedback", { method: "POST", body, headers: { "Content-Type": "application/json" }, keepalive: true });
    }
  } catch {
    /* le retour est facultatif */
  }
}
