import type { ChatMessage } from "@/types/chat";

export const demoChatThread: ChatMessage[] = [
  {
    id: "1",
    role: "user",
    label: "You",
    content:
      "Draft a migration plan for moving rate limits to Redis with per-tenant burst windows.",
  },
  {
    id: "2",
    role: "assistant",
    label: "Nebula",
    content:
      "Proposed three-phase cutover: shadow traffic on dual writes, feature flag per tenant, then authoritative reads from Redis with circuit-broken fallback to Postgres.",
    variant: "accent",
  },
];
