import type { API } from "@hackmd/api";

export async function hackmdFetch(
  client: API,
  path: string,
  method: string = "GET",
  body?: unknown,
): Promise<any> {
  const url = `${client.hackmdAPIEndpointURL}${path}`;
  const isFormData = body instanceof FormData;
  const headers: Record<string, string> = {
    Authorization: `Bearer ${client.accessToken}`,
  };
  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  const init: RequestInit = { method, headers };
  if (body !== undefined) {
    init.body = isFormData ? (body as FormData) : JSON.stringify(body);
  }

  const response = await fetch(url, init);
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`HackMD API error ${response.status}: ${text}`);
  }
  if (response.status === 204) return null;
  return response.json();
}
