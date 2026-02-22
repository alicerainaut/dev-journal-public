export enum TagCategory {
  FRONT = 'front',
  WORK = 'work',
  IMPORTANT = 'important',
  MISC = 'misc',
}

export const TAG_CATEGORIES: Record<
  TagCategory,
  { tags: string[]; classes: string }
> = {
  front: {
    tags: ['front', 'typescript', 'tailwind', 'react', 'css', 'nextjs'],
    classes: 'tag-front',
  },
  work: {
    tags: ['work', 'qr', 'setup'],
    classes: 'tag-work',
  },
  important: { tags: ['important'] as string[], classes: 'tag-important' },
  misc: { tags: ['misc'] as string[], classes: 'tag-misc' },
} satisfies Record<string, { tags: string[]; classes: string }>;

export function getTagClasses(tag: string): string {
  const category = Object.values(TAG_CATEGORIES).find((c) =>
    c.tags.includes(tag)
  );
  return category?.classes ?? 'bg-[#34499D] text-white hover:bg-[#29397A]';
}

export function getListOfTagsFromTag(tag: string | undefined): string[] {
  if (!tag) return [];
  if ((Object.values(TagCategory) as string[]).includes(tag)) {
    return TAG_CATEGORIES[tag as TagCategory].tags;
  }
  return [tag];
}
