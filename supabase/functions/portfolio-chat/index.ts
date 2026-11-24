import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";
import { SYSTEM_PROMPT, KNOWLEDGE } from "./knowledge.ts";
import { isMessageWithinLimit } from "./messageLimits.ts";

const FALLBACK_MESSAGE = "I cannot answer right now. Please use the [contact form](/contact).";

const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(12000),
}).refine(isMessageWithinLimit, { message: "Message is too long" });

const bodySchema = z.object({
  messages: z.array(messageSchema).min(1).max(10),
});

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const parsed = bodySchema.safeParse(await req.json());
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: "Invalid messages" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) {
      console.error("LOVABLE_API_KEY is not configured");
      return new Response(JSON.stringify({ error: FALLBACK_MESSAGE }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const gatewayResponse = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-6-astra",
        instructions: `${SYSTEM_PROMPT}\n\nKNOWLEDGE:\n${KNOWLEDGE}`,
        input: parsed.data.messages.map((m) => ({ role: m.role, content: m.content })),
        reasoning: { effort: "low" },
        stream: true,
      }),
    });

    if (!gatewayResponse.ok || !gatewayResponse.body) {
      const detail = await gatewayResponse.text();
      console.error("Gateway error:", gatewayResponse.status, detail);
      return new Response(JSON.stringify({ error: FALLBACK_MESSAGE }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Convert the gateway SSE stream into a plain text stream of text deltas.
    const upstream = gatewayResponse.body;
    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        const reader = upstream.getReader();
        const decoder = new TextDecoder();
        const encoder = new TextEncoder();
        let buffer = "";
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() ?? "";
            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed.startsWith("data:")) continue;
              const payload = trimmed.slice(5).trim();
              if (payload === "[DONE]") continue;
              try {
                const event = JSON.parse(payload);
                if (event.type === "response.output_text.delta" && typeof event.delta === "string") {
                  controller.enqueue(encoder.encode(event.delta));
                } else if (event.type === "response.failed" || event.type === "error") {
                  console.error("Gateway stream failure:", payload);
                  controller.enqueue(encoder.encode(FALLBACK_MESSAGE));
                  controller.close();
                  return;
                }
              } catch {
                // Incomplete JSON chunk; ignore.
              }
            }
          }
          controller.close();
        } catch (error) {
          console.error("Stream read error:", error);
          try {
            controller.enqueue(encoder.encode(FALLBACK_MESSAGE));
            controller.close();
          } catch {
            // Stream already closed.
          }
        }
      },
    });

    return new Response(stream, {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (error) {
    console.error("Error in portfolio-chat function:", error);
    return new Response(JSON.stringify({ error: FALLBACK_MESSAGE }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
};

serve(handler);
