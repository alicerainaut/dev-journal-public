'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { getTagClasses, TagCategory } from '@/lib/tag-categories';

export const TagFilter = ({
  currentTag,
}: {
  currentTag: string | undefined;
}) => {
  const tagCategories: TagCategory[] = Object.values(TagCategory);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const paramName = 'tag';

  const handleTagClick = (tag: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!tag || currentTag === tag) {
      params.delete(paramName);
    } else {
      params.set(paramName, tag);
    }
    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap items-center gap-2 font-semibold">
      Categories:
      {tagCategories.map((tag) => (
        <button
          key={tag}
          onClick={() => handleTagClick(tag)}
          className={`tag transition-colors ${
            currentTag === tag ? 'bg-[#34499D] text-white' : getTagClasses(tag)
          }`}
        >
          {tag}
        </button>
      ))}
      {currentTag && !(tagCategories as string[]).includes(currentTag) && (
        <button
          onClick={() => handleTagClick('')}
          className="tag bg-gray-200 text-gray-700 transition-colors"
        >
          tag: {currentTag}
        </button>
      )}
    </div>
  );
};
