import { NextResponse } from "next/server";

export const runtime = "nodejs";

async function readJsonOrText(response: Response) {
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return response.json();
  }
  return response.text();
}

export async function POST(request: Request) {
  try {
    const { dataBase64, mimeType, apiKey: keyFromClient } = await request.json();
    const apiKey = keyFromClient || process.env.HEYGEN_API_KEY;

    if (!dataBase64 || !mimeType) {
      return NextResponse.json(
        { error: "Missing file data or MIME type." },
        { status: 400 }
      );
    }
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing HeyGen API key." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(dataBase64, "base64");
    const response = await fetch("https://upload.heygen.com/v1/asset", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": mimeType,
        "X-Api-Key": apiKey,
      },
      body: buffer,
    });
    const data = await readJsonOrText(response);
    return NextResponse.json({
      ok: response.ok,
      status: response.status,
      data,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Upload failed." },
      { status: 500 }
    );
  }
}
