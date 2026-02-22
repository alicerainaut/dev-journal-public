import { Entry, stripMarkdown } from '@/lib/entries';
import Link from 'next/link';
import { getTagClasses } from '@/lib/tag-categories';

export const EntryCard = ({ entry }: { entry: Entry }) => {
  const datesToDisplay = entry.lastEditDate
    ? `${entry.date} / ${entry.lastEditDate}`
    : entry.date;
  return (
    <div className="cursor-pointer rounded-lg bg-white p-6 shadow-md transition-shadow hover:shadow-lg">
      <Link href={`/entries/${entry.slug}`}>
        {/* Title */}
        <h2 className="mb-2 text-2xl font-semibold text-gray-900">
          {entry.title}
        </h2>

        {/* Date */}
        <p className="mb-4 text-sm text-gray-500">{datesToDisplay}</p>
      </Link>

      {/* Tags */}
      <div className="mb-4 flex flex-wrap gap-2">
        {entry.tags.map((tag) => (
          <Link
            key={tag}
            href={`/?tag=${tag}`}
            className={`tag ${getTagClasses(tag)}`}
          >
            {tag}
          </Link>
        ))}
      </div>

      {/* Content Preview */}
      <Link href={`/entries/${entry.slug}`}>
        <p className="line-clamp-5 text-gray-700">
          {stripMarkdown(entry.content)}
        </p>
      </Link>
    </div>
  );
};
