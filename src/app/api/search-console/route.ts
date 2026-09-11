import { google } from "googleapis";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const defaultDate = (daysAgo: number) => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - daysAgo);
  return date.toISOString().slice(0, 10);
};

export async function GET(request: NextRequest) {
  const expectedToken = process.env.SEARCH_CONSOLE_API_TOKEN;
  const providedToken = request.headers.get("authorization")?.replace(
    /^Bearer\s+/i,
    ""
  );

  if (process.env.NODE_ENV === "production" && (!expectedToken || providedToken !== expectedToken)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const keyFile = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_FILE;
  const serviceAccountKeyBase64 =
    process.env.GOOGLE_SERVICE_ACCOUNT_KEY_BASE64;
  const siteUrl = process.env.GOOGLE_SEARCH_CONSOLE_SITE_URL;

  if ((!keyFile && !serviceAccountKeyBase64) || !siteUrl) {
    return NextResponse.json(
      { error: "Search Console API is not configured" },
      { status: 503 }
    );
  }

  try {
    const credentials = serviceAccountKeyBase64
      ? JSON.parse(
          Buffer.from(serviceAccountKeyBase64, "base64").toString("utf8")
        )
      : undefined;
    const auth = new google.auth.GoogleAuth({
      keyFile,
      credentials,
      scopes: ["https://www.googleapis.com/auth/webmasters.readonly"],
    });
    const searchConsole = google.searchconsole({ version: "v1", auth });
    const startDate =
      request.nextUrl.searchParams.get("startDate") ?? defaultDate(90);
    const endDate =
      request.nextUrl.searchParams.get("endDate") ?? defaultDate(3);

    const response = await searchConsole.searchanalytics.query({
      siteUrl,
      requestBody: {
        startDate,
        endDate,
        dimensions: ["query", "page"],
        rowLimit: 25000,
      },
    });

    return NextResponse.json({
      siteUrl,
      startDate,
      endDate,
      rows: response.data.rows ?? [],
    });
  } catch (error) {
    console.error("Search Console API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch Search Console data" },
      { status: 500 }
    );
  }
}