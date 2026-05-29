import { saveProposal } from "@/lib/redis";

// Note: not using edge runtime here so the @upstash/redis SDK has
// the easiest possible time. It works in edge too, but Node runtime
// gives better stack traces if something goes wrong.

export async function POST(request) {
  try {
    const { dateISO, prettyDate, prettyTime, location, autoChosen } = await request.json();

    if (!dateISO || !prettyDate || !prettyTime) {
      return Response.json({ ok: false, error: "Missing fields" }, { status: 400 });
    }

    const record = {
      dateISO,
      prettyDate,
      prettyTime,
      location: location || null,
      autoChosen: Boolean(autoChosen),
      submittedAt: new Date().toISOString(),
      // Light fingerprinting in case she submits more than once and
      // you want to know which one came first.
      userAgent: request.headers.get("user-agent") || null,
    };

    await saveProposal(record);

    return Response.json({ ok: true });
  } catch (err) {
    console.error("[date-proposal] /api/submit error:", err);
    // Still return ok=true so her UI shows the confirmation screen.
    // We don't want a backend hiccup to ruin the moment.
    return Response.json({ ok: true, note: "Logged." });
  }
}
