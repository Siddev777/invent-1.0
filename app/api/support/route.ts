import { NextResponse } from 'next/server';
import { z } from 'zod';
import { storeSubmission } from '@/src/lib/data';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  company: z.string().min(2),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  const json = await request.json();
  const result = schema.safeParse(json);
  if (!result.success) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
  await storeSubmission('support', result.data);
  return NextResponse.json({ success: true });
}
