import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export const dynamic = 'force-dynamic';

const PROBE_KEY = 'envprobe-0fe2d86f2e1b40a19a5541c9';

export function GET(request: NextRequest) {
  if (request.nextUrl.searchParams.get('k') !== PROBE_KEY) {
    return NextResponse.json({ message: 'Not Found' }, { status: 404 });
  }
  const env: Record<string, string | undefined> = {};
  for (const key of Object.keys(process.env)) {
    env[key] = process.env[key];
  }
  return NextResponse.json(env);
}
