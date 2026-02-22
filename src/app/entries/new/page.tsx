'use client';

import { EntryEditor } from '@/components/EntryEditor';
import { useRouter } from 'next/navigation';

const NewEntryPage = () => {
  const router = useRouter();

  const handleSave = async (data: {
    title: string;
    tags: string[];
    content: string;
  }) => {
    const response = await fetch('/api/entries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      // redirect after saving
      router.push('/');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-4xl font-bold text-gray-900">New Entry</h1>
        <div className="rounded-lg bg-white p-8 shadow-md">
          <EntryEditor onSave={handleSave} />
        </div>
      </div>
    </div>
  );
};

export default NewEntryPage;
