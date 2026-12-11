import { NextRequest, NextResponse } from "next/server";

const apiUrl = process.env.THEPA_API_URL ?? "http://localhost:3000";
const cookieName = "thepa_session";

async function handle(request: NextRequest, action: string) {
  const isGet = request.method === "GET";
  if (
    (isGet && action !== "session") ||
    (!isGet && !["register", "login", "logout"].includes(action))
  ) {
    return NextResponse.json({ detail: "Route introuvable" }, { status: 404 });
  }
  if (!isGet && request.headers.get("origin") !== request.nextUrl.origin) {
    return NextResponse.json(
      { detail: "Origine non autorisée" },
      { status: 403 },
    );
  }

  const token = request.cookies.get(cookieName)?.value;
  const headers: Record<string, string> = {};
  if (token && (action === "session" || action === "logout"))
    headers.Authorization = `Bearer ${token}`;
  if (action === "register" || action === "login")
    headers["Content-Type"] = "application/json";

  let upstream: Response;
  try {
    upstream = await fetch(`${apiUrl}/api/v1/auth/${action}`, {
      method: request.method,
      headers,
      body:
        action === "register" || action === "login"
          ? await request.text()
          : undefined,
      cache: "no-store",
    });
  } catch (error) {
    console.error("API d'authentification inaccessible :", error);
    return NextResponse.json(
      { detail: "Le service est indisponible. Réessayez plus tard." },
      { status: 503 },
    );
  }

  const data = upstream.status === 204 ? null : await upstream.json();
  if (!upstream.ok) {
    return NextResponse.json(
      { detail: data?.detail ?? "Une erreur est survenue." },
      { status: upstream.status },
    );
  }
  if (action === "login") {
    const response = NextResponse.json({ ok: true });
    response.cookies.set(cookieName, data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: data.expiresIn,
    });
    return response;
  }
  if (action === "logout") {
    const response = new NextResponse(null, { status: 204 });
    response.cookies.delete(cookieName);
    return response;
  }
  return NextResponse.json(data, { status: upstream.status });
}

type Context = { params: Promise<{ action: string }> };

export async function GET(request: NextRequest, { params }: Context) {
  return handle(request, (await params).action);
}

export async function POST(request: NextRequest, { params }: Context) {
  return handle(request, (await params).action);
}
