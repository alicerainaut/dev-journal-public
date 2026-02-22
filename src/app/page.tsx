import { EntryCard } from '@/components/EntryCard';
import { getAllEntries } from '@/lib/entries';
import Link from 'next/link';
import { Suspense } from 'react';
import { SearchBar } from '@/components/SearchBar';
import { TagFilter } from '@/components/TagFilter';
import { getListOfTagsFromTag, TagCategory } from '@/lib/tag-categories';

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; tag?: TagCategory | string }>;
}) {
  const { search, tag } = await searchParams;
  const allEntries = getAllEntries();
  const lookedUpTags = getListOfTagsFromTag(tag);
  const entries = allEntries
    .filter((entry) =>
      search
        ? entry.title.toLowerCase().includes(search.toLowerCase()) ||
          entry.content.toLowerCase().includes(search.toLowerCase())
        : true
    )
    .filter((entry) =>
      tag ? entry.tags.some((tag) => lookedUpTags.includes(tag)) : true
    );

  return (
    <div className="page-container">
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-4xl font-bold text-gray-900">Dev Journal</h1>
          <Link href="/entries/new" className="btn-primary">
            + New Entry
          </Link>
        </div>

        {/* SearchBar must be wrapped in Suspense --> render a fallback while this loads*/}
        <div className="mb-2 flex flex-col gap-2 rounded-lg bg-white p-6">
          <Suspense
            fallback={
              <div className="h-10 animate-pulse rounded-lg bg-gray-100" />
            }
          >
            <SearchBar />
            <div className="flex items-center justify-between font-semibold">
              <TagFilter currentTag={tag} />
              Total entries: {allEntries.length}
            </div>
          </Suspense>
        </div>

        <div className="flex flex-col gap-4">
          {entries.length === 0 ? (
            <p>No entries yet!</p>
          ) : (
            entries.map((entry) => <EntryCard key={entry.slug} entry={entry} />)
          )}
        </div>
      </div>
    </div>
  );
}
