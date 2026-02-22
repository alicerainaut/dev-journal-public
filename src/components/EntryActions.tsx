'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export const EntryActions = ({ slug }: { slug: string }) => {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm('Delete this entry?')) return;

    const response = await fetch(`/api/entries/${slug}`, {
      method: 'DELETE',
    });

    if (response.ok) {
      router.push('/');
    }
  };

  return (
    <div className="mt-8 flex gap-3">
      <Link
        href={`/entries/${slug}/edit`}
        className="rounded-lg bg-gray-100 px-4 py-2 text-gray-700 transition-colors hover:bg-gray-200"
      >
        Edit
      </Link>
      <button
        onClick={handleDelete}
        className="rounded-lg bg-[#A85E57] px-4 py-2 text-white transition-colors hover:bg-[#8A4D47]"
      >
        Delete
      </button>
    </div>
  );
};
