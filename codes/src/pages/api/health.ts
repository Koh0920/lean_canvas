import type { APIRoute } from 'astro';

// Readiness probe for Ato (GET /api/health).
export const GET: APIRoute = () =>
  new Response(JSON.stringify({ status: 'ok' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
