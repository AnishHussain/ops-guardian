import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Talk to Kestra internally on localhost:8080
    const res = await fetch('http://localhost:8080/api/v1/executions/search?page=1&size=10&sort=state.startDate:desc', {
      cache: 'no-store',
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ results: [] }, { status: 500 });
  }
}