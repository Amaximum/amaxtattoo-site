import { NextResponse, type NextRequest } from "next/server";
import { checkBookingReceipt, deliverBooking, receiptLifetime, validRequestId } from "@/lib/booking-delivery";
import { isEmail, validateBooking } from "@/lib/booking-validation";
import { portfolio } from "@/content/portfolio";

const maxBodyBytes = 32 * 1024;
const entities: Record<string, string> = {
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => entities[character]).replace(/\n/g, "<br>");
}

function failure(error: string, status: number) {
  return NextResponse.json({ error }, { status, headers: { "Cache-Control": "private, no-store" } });
}

function deliveryError(reason: string, status = 502) {
  console.error("Consultation request delivery failed:", reason);
  return failure("We couldn’t confirm delivery. Please contact the studio directly.", status);
}

export async function GET(request: NextRequest) {
  const id = request.headers.get("Idempotency-Key");
  if (!id || !validRequestId.test(id) || request.cookies.get(`booking-${id}`)?.value !== "pending") {
    return failure("No pending request.", 404);
  }
  try {
    const received = await checkBookingReceipt(id);
    if (received === null) return failure("Receipt verification is unavailable.", 503);
    return NextResponse.json({ received }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    if (!(error instanceof Error)) throw error;
    console.warn("Consultation receipt check unavailable.");
    return failure("Receipt verification is unavailable.", 503);
  }
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return failure("Submit the consultation form as JSON.", 415);
  }
  const tooLarge = () => failure("Please shorten your request.", 413);
  if (Number(request.headers.get("content-length")) > maxBodyBytes) return tooLarge();

  const raw = await request.text();
  if (Buffer.byteLength(raw) > maxBodyBytes) return tooLarge();
  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    return failure("The request could not be read. Please check the form.", 400);
  }
  const result = validateBooking(input, new Date(), portfolio);
  if (!result.ok) return failure(result.error, 400);
  const requestId = (request.headers.get("Idempotency-Key") ?? crypto.randomUUID()).toLowerCase();
  if (!validRequestId.test(requestId)) {
    return failure("Invalid request reference. Reload the page and try again.", 400);
  }

  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const to = process.env.BOOKING_TO_EMAIL?.trim();
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT?.trim() || "587");
  const secure = process.env.SMTP_SECURE?.trim().toLowerCase() || (port === 465 ? "true" : "false");
  if (!user || !isEmail(user) || !pass?.trim() || pass.includes("REPLACE_WITH") || !to || !isEmail(to)) {
    return deliveryError("Missing or invalid SMTP sender, credentials or recipient", 503);
  }
  if (!Number.isInteger(port) || port < 1 || port > 65535 || !["true", "false"].includes(secure) ||
      (port === 465 && secure !== "true") || (port === 587 && secure !== "false")) {
    return deliveryError("Invalid SMTP port or TLS mode", 503);
  }

  const data = result.data;
  const testId = process.env.BOOKING_TEST_REQUEST_ID;
  if (testId && (process.env.VERCEL || testId !== requestId)) {
    return deliveryError("Local test is restricted to one approved request", 503);
  }
  const subject = testId ? "AMAX TATTOO — WEBSITE BOOKING TEST" : "New AMAX Tattoo consultation request";
  const fields = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone || "Not provided"],
    ["City", data.city],
    ["Project", data.service],
    ["Portfolio reference", data.photoNumber ? `Photo ${data.photoNumber} (inspiration only)` : "Not selected"],
    ["Preferred date", data.preferredDate || "Flexible"],
    ["Preferred time (Toronto)", data.preferredTime || "Flexible"],
    ["Mobile enquiry", data.mobileRequested ? "Yes" : "No"],
    ["Details", data.details],
    ["Submitted (UTC)", new Date().toISOString()],
  ];
  const text = [subject, ...fields.map(([label, value]) => `${label}: ${value}`)].join("\n");
  const html = `<h2>${subject}</h2>` + fields.map(([label, value]) =>
    `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`,
  ).join("");

  try {
    const delivery = await deliverBooking(requestId, { host, port, secure: secure === "true", user, pass, to }, {
      replyTo: { name: data.name, address: data.email },
      subject, text, html,
    });
    if (delivery.status === "pending") {
      return failure("This request is already being processed. Please wait.", 409);
    }
    if (delivery.status === "rejected") return deliveryError("Recipient not accepted");
    const response = NextResponse.json({
      accepted: true,
      received: delivery.status === "received",
      duplicate: delivery.status === "duplicate",
    });
    if (delivery.status === "accepted" && request.headers.get("X-Check-Receipt") === "1") {
      response.cookies.set(`booking-${requestId}`, "pending", {
        httpOnly: true, secure: true, sameSite: "strict", path: "/api/booking", maxAge: receiptLifetime,
      });
    }
    return response;
  } catch (error) {
    const code = error instanceof Error && "code" in error ? String(error.code) : "";
    return deliveryError(/^[A-Z_]{2,24}$/.test(code) ? code : "SMTP transport error");
  }
}
