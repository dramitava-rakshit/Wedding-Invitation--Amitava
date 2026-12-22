import { NextResponse } from "next/server";
import type { InitialBlessing } from "@/config/wedding.config";

export const dynamic = "force-dynamic";

function getSheetsUrl(): string {
  const url = (
    process.env.GOOGLE_SHEETS_WEBAPP_URL ||
    process.env.NEXT_PUBLIC_RSVP_WEBHOOK_URL ||
    ""
  ).trim();
  return url;
}

function isValidHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export async function GET() {
  const sheetsUrl = getSheetsUrl();
  if (!sheetsUrl || !isValidHttpUrl(sheetsUrl)) {
    return NextResponse.json({
      ok: true,
      configured: false,
      blessings: [] as InitialBlessing[],
    });
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    const res = await fetch(sheetsUrl, {
      method: "GET",
      cache: "no-store",
      redirect: "follow",
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, configured: true, blessings: [], error: "Upstream error" },
        { status: 502 }
      );
    }

    const data = (await res.json()) as {
      ok?: boolean;
      blessings?: unknown[];
    };

    const blessings: InitialBlessing[] = Array.isArray(data.blessings)
      ? data.blessings
          .map((item) => {
            const obj = item as Record<string, unknown>;
            return {
              id: String(obj.id ?? "").trim(),
              author: String(obj.author ?? "").trim().slice(0, 120),
              relation: String(obj.relation ?? "Wedding Guest")
                .trim()
                .slice(0, 120),
              message: String(obj.message ?? "").trim().slice(0, 1000),
              timestamp: String(obj.timestamp ?? "").trim(),
            };
          })
          .filter((b) => b.id && b.author && b.message)
      : [];

    return NextResponse.json({
      ok: true,
      configured: true,
      blessings,
    });
  } catch {
    return NextResponse.json(
      { ok: false, configured: true, blessings: [], error: "Fetch failed" },
      { status: 502 }
    );
  }
}

interface RsvpRequestBody {
  name?: string;
  relation?: string;
  attending?: string;
  guestCount?: number;
  events?: string[];
  dietary?: string;
  message?: string;
  submittedAt?: string;
  website?: string; // honeypot
}

export async function POST(req: Request) {
  let body: RsvpRequestBody;
  try {
    body = (await req.json()) as RsvpRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body" },
      { status: 400 }
    );
  }

  // Quietly ignore bot submissions that fill the hidden honeypot field
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, configured: true, savedRemotely: true });
  }

  const name = String(body.name ?? "").trim().slice(0, 120);
  if (!name) {
    return NextResponse.json(
      { ok: false, error: "Name is required" },
      { status: 400 }
    );
  }

  const attending = body.attending === "blessing" ? "blessing" : "yes";
  const relation = String(body.relation ?? "").trim().slice(0, 120) || "Cherished Guest";
  const guestCount =
    attending === "blessing"
      ? 0
      : Math.max(1, Math.min(20, Math.round(Number(body.guestCount) || 1)));
  const events = Array.isArray(body.events)
    ? body.events.map((ev) => String(ev).trim().slice(0, 60)).filter(Boolean).slice(0, 10)
    : [];
  const dietary = String(body.dietary ?? "").trim().slice(0, 120);
  const message = String(body.message ?? "").trim().slice(0, 1000);
  const submittedAt = new Date().toISOString();

  const payload = {
    name,
    relation,
    attending,
    guestCount,
    events,
    dietary,
    message,
    submittedAt,
  };

  const sheetsUrl = getSheetsUrl();
  if (!sheetsUrl || !isValidHttpUrl(sheetsUrl)) {
    return NextResponse.json({
      ok: true,
      configured: false,
      savedRemotely: false,
      blessing: message
        ? {
            id: `local-${Date.now()}`,
            author: name,
            relation,
            message,
            timestamp: submittedAt,
          }
        : null,
    });
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);

    // text/plain avoids CORS/redirect quirks with Google Apps Script Web Apps
    const res = await fetch(sheetsUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) {
      return NextResponse.json({
        ok: false,
        configured: true,
        savedRemotely: false,
        error: "Could not save to Google Sheets",
      });
    }

    const result = (await res.json()) as {
      ok?: boolean;
      id?: string;
      blessing?: InitialBlessing | null;
    };

    if (!result.ok) {
      return NextResponse.json({
        ok: false,
        configured: true,
        savedRemotely: false,
        error: "Spreadsheet rejected entry",
      });
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      savedRemotely: true,
      id: result.id,
      blessing:
        result.blessing ??
        (message
          ? {
              id: result.id || `rsvp-${Date.now()}`,
              author: name,
              relation,
              message,
              timestamp: submittedAt,
            }
          : null),
    });
  } catch {
    return NextResponse.json({
      ok: false,
      configured: true,
      savedRemotely: false,
      error: "Network error saving RSVP",
    });
  }
}
