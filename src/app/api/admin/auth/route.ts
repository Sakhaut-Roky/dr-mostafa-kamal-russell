import { NextResponse } from "next/server";

const DEFAULT_PASSCODE = "russell2026";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const passcode = typeof body?.passcode === "string" ? body.passcode.trim() : "";
    const expected = process.env.ADMIN_PASSWORD || DEFAULT_PASSCODE;

    if (!passcode || passcode !== expected) {
      return NextResponse.json(
        { error: "Invalid editorial passcode. Please try again." },
        { status: 401 }
      );
    }

    const res = NextResponse.json({ authenticated: true }, { status: 200 });
    res.cookies.set("russell_admin_session", "verified", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function GET(request: Request) {
  const cookieHeader = request.headers.get("cookie") || "";
  const isVerified = cookieHeader.includes("russell_admin_session=verified");
  return NextResponse.json({ authenticated: isVerified }, { status: 200 });
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false }, { status: 200 });
  res.cookies.set("russell_admin_session", "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
