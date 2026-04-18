import { notFound } from 'next/navigation';
import { getEntry } from '@/lib/entries';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';
import { getAllEntries } from '@/lib/entries';
import { EntryActions } from '@/components/EntryActions';
import { getTagClasses } from '@/lib/tag-categories';

export function generateStaticParams() {
  const entries = getAllEntries();

  return entries.map((entry) => ({
    slug: entry.slug,
  }));
}

const EntryPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const entry = getEntry(slug);

  if (!entry) {
    notFound();
  }

  const dates = entry.lastEditDate
    ? `${entry.date} / ${entry.lastEditDate}`
    : entry.date;
  return (
    <div className="page-container">
      <div className="mx-auto max-w-3xl">
        {/* Back button */}
        <Link
          href="/"
          className="my-4 inline-block text-[#5779A8] hover:text-[#344966]"
        >
          ← Back to all entries
        </Link>

        {/* Entry header */}
        <article className="rounded-lg bg-white p-8 shadow-md">
          <h1 className="mb-2 text-4xl font-bold text-gray-900">
            {entry.title}
          </h1>

          <p className="mb-4 text-gray-500">{dates}</p>

          {/* Tags */}
          <div className="mb-8 flex gap-2">
            {entry.tags.map((tag) => (
              <span key={tag} className={`tag ${getTagClasses(tag)}`}>
                {tag}
              </span>
            ))}
          </div>

          {/* Markdown content */}
          <div className="markdown">
            <ReactMarkdown skipHtml remarkPlugins={[remarkGfm]}>
              {entry.content}
            </ReactMarkdown>
          </div>

          <EntryActions slug={entry.slug} />
        </article>
      </div>
    </div>
  );
};

export default EntryPage;
