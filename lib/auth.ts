export const AUTH_COOKIE = "hritvi_auth";

export async function passwordHash(): Promise<string> {
  const pw = process.env.DASHBOARD_PASSWORD || "";
  const data = new TextEncoder().encode("hritvi-salt:" + pw);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
