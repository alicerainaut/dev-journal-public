'use client';

import { EntryEditor } from '@/components/EntryEditor';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const EditEntryPage = ({ params }: { params: Promise<{ slug: string }> }) => {
  const router = useRouter();
  const [slug, setSlug] = useState<string>('');
  const [entry, setEntry] = useState<{
    title: string;
    tags: string[];
    content: string;
  } | null>(null);

  useEffect(() => {
    params.then(({ slug }) => {
      setSlug(slug);
      fetch(`/api/entries/${slug}`)
        .then((res) => res.json())
        .then((data) => setEntry(data));
    });
  }, [params]);

  const handleSave = async (data: {
    title: string;
    tags: string[];
    content: string;
  }) => {
    const response = await fetch(`/api/entries/${slug}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      router.push(`/entries/${slug}`);
    }
  };

  if (!entry) return <div className="p-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-4xl font-bold text-gray-900">Edit Entry</h1>
        <div className="rounded-lg bg-white p-8 shadow-md">
          <EntryEditor
            onSave={handleSave}
            initialTitle={entry.title}
            initialTags={entry.tags}
            initialContent={entry.content}
          />
        </div>
      </div>
    </div>
  );
};

export default EditEntryPage;
