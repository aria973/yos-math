import { runSeed } from "@/lib/seed-db";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    await runSeed();
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json(
      { ok: false, error: String(e) },
      { status: 500 },
    );
  }
}
