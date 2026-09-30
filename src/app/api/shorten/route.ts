const SHORTENER_API_URL = "http://5.223.43.229:4003/api/shorten";

interface ShortenRequestBody {
  url?: unknown;
  alias?: unknown;
}

export async function POST(request: Request) {
  let requestBody: ShortenRequestBody;

  try {
    requestBody = (await request.json()) as ShortenRequestBody;
  } catch {
    return Response.json({ message: "Invalid request" }, { status: 400 });
  }

  const payload: { url: string; alias?: string } = {
    url: typeof requestBody.url === "string" ? requestBody.url : "",
  };

  if (typeof requestBody.alias === "string" && requestBody.alias.trim()) {
    payload.alias = requestBody.alias.trim();
  }

  try {
    const response = await fetch(SHORTENER_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const responseBody: unknown = await response.json();
    return Response.json(responseBody, { status: response.status });
  } catch {
    return Response.json({ message: "URL shortening service is unavailable" }, { status: 502 });
  }
}
