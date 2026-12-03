import { processImageDiscoveryRequest } from '../../server/imageDiscoveryHandler.ts';

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return Response.json(
      {
        error: 'Method not allowed. Use POST /api/admin/discover-images.',
        code: 'METHOD_NOT_ALLOWED',
      },
      {
        status: 405,
        headers: {
          Allow: 'POST',
          'Cache-Control': 'no-store',
        },
      }
    );
  }

  let body: unknown = {};
  try {
    const rawText = await req.text();
    body = rawText.trim() ? JSON.parse(rawText) : {};
  } catch {
    return Response.json(
      {
        error: 'Invalid JSON request body.',
        code: 'INVALID_JSON',
      },
      {
        status: 400,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  }

  const result = await processImageDiscoveryRequest({
    authorizationHeader: req.headers.get('authorization'),
    body,
  });

  return Response.json(result.body, {
    status: result.status,
    headers: { 'Cache-Control': 'no-store' },
  });
}
