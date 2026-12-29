import { POST as forward } from "@sentry/nextjs/tunnel";

/** Tunelul pentru erorile din browser. Înlocuiește ruta generată de Sentry, care nu are limită și expira la 300 de secunde. */
export const maxDuration = 10;

/** Sub limita rutei, ca funcția să răspundă singură în loc să fie oprită de Vercel. */
const LIMIT_MS = 8_000;

export async function POST(request: Request): Promise<Response> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<Response>((resolve) => {
    timer = setTimeout(() => resolve(new Response(null, { status: 504 })), LIMIT_MS);
  });
  try {
    // Acoperă și citirea cererii din browser, și trimiterea către Sentry.
    return await Promise.race([forward(request), timeout]);
  } catch {
    return new Response(null, { status: 502 });
  } finally {
    clearTimeout(timer);
  }
}
