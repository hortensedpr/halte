import { z } from "zod";

// Retours anonymes : aucun contenu de conversation, aucun identifiant.

const Schema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("message"), rating: z.enum(["up", "down"]) }),
  z.object({
    kind: z.literal("session"),
    score: z.number().int().min(1).max(5),
    comment: z.string().max(500).optional(),
  }),
  z.object({
    kind: z.literal("exercise"),
    exercise: z.string().max(40),
    before: z.number().int().min(1).max(5),
    after: z.number().int().min(1).max(5),
  }),
]);

export async function POST(req: Request) {
  let parsed;
  try {
    parsed = Schema.safeParse(await req.json());
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!parsed.success) return new Response(null, { status: 400 });

  console.log(JSON.stringify({ event: "feedback", at: new Date().toISOString(), ...parsed.data }));
  return new Response(null, { status: 204 });
}
