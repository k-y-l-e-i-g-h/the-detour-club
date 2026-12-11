import { NextResponse } from "next/server";

const COOKIE_NAME = "detour_auth";

export async function POST(request: Request) {
  const body = (await request.json()) as { password?: string };
  const expected = process.env.SITE_PASSWORD || "detour";

  if (!body.password || body.password !== expected) {
    return NextResponse.json({ ok: false, error: "Wrong password" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE_NAME, expected, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return response;
}
