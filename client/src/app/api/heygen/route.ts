import { NextResponse } from "next/server";

export const runtime = "nodejs";

function buildHeaders(apiKey: string) {
  return {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-Api-Key": apiKey,
  };
}

async function readJsonOrText(response: Response) {
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return response.json();
  }
  return response.text();
}

export async function POST(request: Request) {
  try {
    const { endpoint, payload, apiKey: keyFromClient } = await request.json();
    const apiKey = keyFromClient || process.env.HEYGEN_API_KEY;

    if (!endpoint || payload === undefined) {
      return NextResponse.json(
        { error: "Missing endpoint or payload." },
        { status: 400 }
      );
    }
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing HeyGen API key." },
        { status: 400 }
      );
    }

    const response = await fetch(endpoint, {
      method: "POST",
      headers: buildHeaders(apiKey),
      body: JSON.stringify(payload),
    });
    const data = await readJsonOrText(response);
    return NextResponse.json({
      ok: response.ok,
      status: response.status,
      data,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Request failed." },
      { status: 500 }
    );
  }
}
