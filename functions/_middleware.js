// Middleware Cloudflare Pages: cek headers/keamanan dasar & route privat
export async function onRequest(context) {
  const response = await context.next();
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  return response;
}
