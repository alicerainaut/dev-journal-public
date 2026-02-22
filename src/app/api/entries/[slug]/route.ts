import { getEntry, updateEntry, deleteEntry } from '@/lib/entries';
import { NextResponse } from 'next/server';

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export const GET = async (_request: Request, { params }: RouteParams) => {
  const { slug } = await params;
  const entry = getEntry(slug);

  if (!entry) {
    return NextResponse.json({ error: 'Entry not found' }, { status: 404 });
  }

  return NextResponse.json(entry);
};

export const PUT = async (request: Request, { params }: RouteParams) => {
  const { slug } = await params;
  const body = await request.json();
  const { title, tags, content } = body;

  if (!title || !content) {
    return NextResponse.json(
      { error: 'Title and content are required' },
      { status: 400 }
    );
  }

  try {
    const entry = updateEntry(slug, { title, tags: tags ?? [], content });
    return NextResponse.json(entry);
  } catch {
    return NextResponse.json({ error: 'Entry not found' }, { status: 404 });
  }
};

export const DELETE = async (_request: Request, { params }: RouteParams) => {
  const { slug } = await params;

  try {
    deleteEntry(slug);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Entry not found' }, { status: 404 });
  }
};
