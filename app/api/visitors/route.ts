import { createSign } from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type PeriodTotals = {
  totalUsers: number;
  sessions: number;
  screenPageViews: number;
  averageSessionDuration: number;
};

type DayStat = {
  date: string;
  totalUsers: number;
  screenPageViews: number;
};

type TokenCache = {
  accessToken: string;
  expiresAt: number;
};

let cachedToken: TokenCache | null = null;

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/, "");
}

async function getGoogleAccessToken(
  clientEmail: string,
  privateKey: string,
): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && cachedToken.expiresAt - 60 > now) {
    return cachedToken.accessToken;
  }

  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/analytics.readonly",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    }),
  );

  const signingInput = `${header}.${claim}`;
  const signer = createSign("RSA-SHA256");
  signer.update(signingInput);
  signer.end();
  const signature = base64UrlEncode(signer.sign(privateKey));
  const assertion = `${signingInput}.${signature}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
  });

  if (!tokenRes.ok) {
    throw new Error(`OAuth token exchange failed (${tokenRes.status})`);
  }

  const tokenData = (await tokenRes.json()) as {
    access_token?: string;
    expires_in?: number;
  };
  if (!tokenData.access_token) {
    throw new Error("OAuth response missing access_token");
  }

  cachedToken = {
    accessToken: tokenData.access_token,
    expiresAt: now + (tokenData.expires_in ?? 3600),
  };
  return tokenData.access_token;
}

type GaRow = {
  dimensionValues?: { value?: string }[];
  metricValues?: { value?: string }[];
};

type GaRunReportResponse = {
  rows?: GaRow[];
};

async function runGaReport(
  propertyId: string,
  accessToken: string,
  body: Record<string, unknown>,
): Promise<GaRunReportResponse> {
  const res = await fetch(
    `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    },
  );
  if (!res.ok) {
    throw new Error(`GA4 runReport failed (${res.status})`);
  }
  return (await res.json()) as GaRunReportResponse;
}

function parseTotals(row?: GaRow): PeriodTotals {
  const vals = row?.metricValues ?? [];
  return {
    totalUsers: Number(vals[0]?.value ?? 0),
    sessions: Number(vals[1]?.value ?? 0),
    screenPageViews: Number(vals[2]?.value ?? 0),
    averageSessionDuration: Number(vals[3]?.value ?? 0),
  };
}

function formatGaDate(yyyymmdd: string): string {
  if (/^\d{8}$/.test(yyyymmdd)) {
    return `${yyyymmdd.slice(0, 4)}-${yyyymmdd.slice(4, 6)}-${yyyymmdd.slice(6, 8)}`;
  }
  return yyyymmdd;
}

function buildLastSevenDaysSkeleton(): string[] {
  const dates: string[] = [];
  const todayUtc = new Date();
  for (let offset = 7; offset >= 1; offset--) {
    const d = new Date(
      Date.UTC(
        todayUtc.getUTCFullYear(),
        todayUtc.getUTCMonth(),
        todayUtc.getUTCDate() - offset,
      ),
    );
    dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
}

export async function GET() {
  const propertyId = process.env.GA_PROPERTY_ID?.trim();
  const clientEmail = process.env.GA_CLIENT_EMAIL?.trim();
  const rawKey = process.env.GA_PRIVATE_KEY?.trim();

  if (!propertyId || !clientEmail || !rawKey) {
    return NextResponse.json(
      { status: "unconfigured" },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }

  const privateKey = rawKey.replace(/\\n/g, "\n");

  try {
    const accessToken = await getGoogleAccessToken(clientEmail, privateKey);

    const [summaryReport, dailyReport] = await Promise.all([
      runGaReport(propertyId, accessToken, {
        dateRanges: [
          { startDate: "7daysAgo", endDate: "yesterday", name: "current" },
          { startDate: "14daysAgo", endDate: "8daysAgo", name: "previous" },
        ],
        metrics: [
          { name: "totalUsers" },
          { name: "sessions" },
          { name: "screenPageViews" },
          { name: "averageSessionDuration" },
        ],
      }),
      runGaReport(propertyId, accessToken, {
        dateRanges: [{ startDate: "7daysAgo", endDate: "yesterday" }],
        dimensions: [{ name: "date" }],
        metrics: [{ name: "totalUsers" }, { name: "screenPageViews" }],
        orderBys: [{ dimension: { dimensionName: "date" }, desc: false }],
      }),
    ]);

    let currentRow: GaRow | undefined;
    let previousRow: GaRow | undefined;
    for (const row of summaryReport.rows ?? []) {
      const rangeName = row.dimensionValues?.[0]?.value;
      if (rangeName === "current") currentRow = row;
      else if (rangeName === "previous") previousRow = row;
    }

    const dailyMap = new Map<string, DayStat>();
    for (const row of dailyReport.rows ?? []) {
      const iso = formatGaDate(row.dimensionValues?.[0]?.value ?? "");
      if (!iso) continue;
      dailyMap.set(iso, {
        date: iso,
        totalUsers: Number(row.metricValues?.[0]?.value ?? 0),
        screenPageViews: Number(row.metricValues?.[1]?.value ?? 0),
      });
    }

    const expectedDates = buildLastSevenDaysSkeleton();
    const days: DayStat[] =
      dailyMap.size > 0
        ? expectedDates.map(
            (date) =>
              dailyMap.get(date) ?? {
                date,
                totalUsers: 0,
                screenPageViews: 0,
              },
          )
        : expectedDates.map((date) => ({
            date,
            totalUsers: 0,
            screenPageViews: 0,
          }));

    return NextResponse.json(
      {
        status: "ready",
        current: parseTotals(currentRow),
        previous: parseTotals(previousRow),
        days,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { status: "unavailable" },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
