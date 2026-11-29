import { NextResponse } from 'next/server';

/** Returns a JSON response with Cache-Control: no-store. */
export function jsonNoStore<T>(data: T, status = 200): NextResponse<T> {
  return NextResponse.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}
