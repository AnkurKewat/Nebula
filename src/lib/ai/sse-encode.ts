import type { SsePayload } from "@/lib/ai/types";

const encoder = new TextEncoder();

export function encodeSseData(payload: SsePayload): Uint8Array {
  return encoder.encode(`data: ${JSON.stringify(payload)}\n\n`);
}
