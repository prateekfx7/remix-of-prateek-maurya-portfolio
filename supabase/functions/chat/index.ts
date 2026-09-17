import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

// Restrict which origins may call this function. Set ALLOWED_ORIGINS to a
// comma-separated list of origins (e.g. "https://example.com,https://www.example.com").
// If unset, falls back to "*" so local development keeps working.
const ALLOWED_ORIGINS = (Deno.env.get("ALLOWED_ORIGINS") ?? "*")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const ALLOW_ALL_ORIGINS = ALLOWED_ORIGINS.includes("*");

const baseCorsHeaders: Record<string, string> = {
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  Vary: "Origin",
};

function corsHeadersFor(req: Request): Record<string, string> {
  const origin = req.headers.get("Origin");
  if (ALLOW_ALL_ORIGINS) {
    return { ...baseCorsHeaders, "Access-Control-Allow-Origin": "*" };
  }
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    return { ...baseCorsHeaders, "Access-Control-Allow-Origin": origin };
  }
  // Origin not allowed: return headers without an allow-origin so the browser blocks it.
  return { ...baseCorsHeaders };
}

// Input constraints to prevent abuse of the (paid) AI gateway.
const MAX_MESSAGES = 50;
const MAX_CONTENT_LENGTH = 8000;
const ALLOWED_ROLES = new Set(["user", "assistant"]);

type ChatMessage = { role: string; content: string };

function validateMessages(input: unknown): { ok: true; messages: ChatMessage[] } | { ok: false; error: string } {
  if (!Array.isArray(input)) {
    return { ok: false, error: "'messages' must be an array." };
  }
  if (input.length === 0) {
    return { ok: false, error: "'messages' must not be empty." };
  }
  if (input.length > MAX_MESSAGES) {
    return { ok: false, error: `Too many messages (max ${MAX_MESSAGES}).` };
  }

  const messages: ChatMessage[] = [];
  for (const item of input) {
    if (typeof item !== "object" || item === null) {
      return { ok: false, error: "Each message must be an object." };
    }
    const { role, content } = item as Record<string, unknown>;
    if (typeof role !== "string" || !ALLOWED_ROLES.has(role)) {
      return { ok: false, error: "Each message must have a valid role ('user' or 'assistant')." };
    }
    if (typeof content !== "string") {
      return { ok: false, error: "Each message 'content' must be a string." };
    }
    if (content.length === 0 || content.length > MAX_CONTENT_LENGTH) {
      return { ok: false, error: `Each message 'content' must be between 1 and ${MAX_CONTENT_LENGTH} characters.` };
    }
    messages.push({ role, content });
  }

  return { ok: true, messages };
}

serve(async (req) => {
  const corsHeaders = corsHeadersFor(req);

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON body." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const messagesInput = (body as { messages?: unknown } | null)?.messages;
    const validation = validateMessages(messagesInput);
    if (!validation.ok) {
      return new Response(JSON.stringify({ error: validation.error }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const { messages } = validation;

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { 
            role: "system", 
            content: "You are a helpful, friendly AI assistant. You provide clear, concise, and accurate answers. You can help with a wide range of topics including coding, writing, analysis, and general questions. Keep your responses well-formatted using markdown when appropriate." 
          },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI usage limit reached. Please add credits to continue." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "AI service temporarily unavailable" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Chat function error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
