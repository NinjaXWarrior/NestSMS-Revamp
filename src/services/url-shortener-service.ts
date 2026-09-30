interface ShortUrlResult {
  shortUrl: string;
}

interface ApiResponseBody {
  data?: ShortUrlResult;
  message?: string;
  shortUrl?: string;
}

export async function shortenUrl(url: string, alias?: string): Promise<string> {
  const payload: { url: string; alias?: string } = { url };

  if (alias?.trim()) {
    payload.alias = alias.trim();
  }

  const response = await fetch("/api/shorten", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const responseBody = (await response.json()) as ApiResponseBody;

  if (!response.ok) {
    throw new Error(responseBody.message || "Unable to shorten this URL");
  }

  const shortUrl = responseBody.data?.shortUrl ?? responseBody.shortUrl;
  if (!shortUrl) {
    throw new Error("The shortening service returned an invalid response");
  }

  return shortUrl;
}
