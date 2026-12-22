import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, createSessionToken } from "@/lib/auth";
import { registerUserAccount } from "@/lib/coupled-store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const password = String(body.password || "");

    if (!name || !email || password.length < 6) {
      return NextResponse.json(
        { error: "Name, valid email, and password (6+ chars) are required." },
        { status: 400 }
      );
    }

    const result = await registerUserAccount({ name, email, password });
    if (result.error || !result.user) {
      return NextResponse.json(
        { error: result.error || "Could not create account." },
        { status: 409 }
      );
    }

    const token = await createSessionToken(result.user);
    const response = NextResponse.json({ user: result.user }, { status: 201 });
    response.cookies.set(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Unable to register account right now." },
      { status: 500 }
    );
  }
}
