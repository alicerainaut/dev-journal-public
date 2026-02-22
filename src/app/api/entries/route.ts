import { NextResponse } from 'next/server';
import { createEntry, getAllEntries } from '@/lib/entries';

export const GET = () => {
  const entries = getAllEntries();
  return NextResponse.json(entries);
};

export const POST = async (request: Request) => {
  const body = await request.json();
  const { title, tags, content } = body;

  if (!title || !content) {
    return NextResponse.json(
      { error: 'Title and content are required' },
      { status: 400 }
    );
  }

  const entry = createEntry({ title, tags: tags ?? [], content });
  return NextResponse.json(entry, { status: 201 });
};
