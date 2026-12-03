import { NextResponse } from "next/server";
import { validateRequest, type AppointmentRequest } from "@/lib/appointment";
import { PRACTICE } from "@/lib/site";

/**
 * Same-origin endpoint the booking form posts to. It validates, then forwards to the FastAPI service
 * (APPOINTMENT_API_URL), which stores the request and emails the office. If the API is not configured
 * it says so honestly instead of pretending the request was received.
 */
export async function POST(req: Request) {
  let body: Partial<AppointmentRequest>;
  try {
    body = (await req.json()) as Partial<AppointmentRequest>;
  } catch {
    return NextResponse.json({ detail: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled: answer like a success so bots learn nothing, store nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true }, { status: 202 });
  }

  const errors = validateRequest(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ detail: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  const api = process.env.APPOINTMENT_API_URL;
  if (!api) {
    return NextResponse.json(
      { detail: `Online requests are not available right now. Please call ${PRACTICE.phone}.` },
      { status: 503 },
    );
  }

  const forwardedFor = req.headers.get("x-forwarded-for") ?? "";
  try {
    const res = await fetch(`${api.replace(/\/$/, "")}/api/appointment-requests`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": forwardedFor,
        ...(process.env.APPOINTMENT_API_KEY ? { "X-Internal-Key": process.env.APPOINTMENT_API_KEY } : {}),
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ detail: `We could not send your request. Please call ${PRACTICE.phone}.` }, { status: 502 });
  }
}
