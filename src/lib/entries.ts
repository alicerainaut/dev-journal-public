import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface Entry {
  content: string;
  date: string;
  lastEditDate?: string;
  slug: string;
  tags: string[];
  title: string;
}

// process.cwd() returns project root directory
const entriesDirectory = path.join(process.cwd(), 'entries');

/* ENTRIES */
export const getAllEntries = (): Entry[] => {
  // Get all filenames in the entries directory
  const fileNames = fs.readdirSync(entriesDirectory);

  // Map over filenames and parse each markdown file
  const entries = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      // Extract slug from filename (remove .md extension)
      const slug = fileName.replace(/\.md$/, '');

      // Read the markdown file
      const fullPath = path.join(entriesDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');

      // Parse frontmatter and content with gray-matter
      const { data, content } = matter(fileContents);

      // Return the entry object
      return {
        content,
        date: data.date,
        lastEditDate: data.lastEditDate,
        slug,
        tags: data.tags || [],
        title: data.title,
      };
    });

  // Sort by date, newest first
  return entries.sort((a, b) => (a.date > b.date ? -1 : 1));
};

export function getEntry(slug: string): Entry | null {
  try {
    const fullPath = path.join(entriesDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title,
      date: data.date,
      tags: data.tags || [],
      lastEditDate: data.lastEditDate,
      content,
    };
  } catch (error) {
    // File doesn't exist
    return null;
  }
}

export function stripMarkdown(markdown: string): string {
  return markdown
    .replace(/^#+\s+/gm, '') // Remove headings (#, ##, etc.)
    .replace(/\*\*(.+?)\*\*/g, '$1') // Remove bold
    .replace(/\*(.+?)\*/g, '$1') // Remove italic
    .replace(/`(.+?)`/g, '$1') // Remove inline code
    .replace(/\[(.+?)\]\(.+?\)/g, '$1') // Remove links, keep text
    .replace(/^[-*+]\s+/gm, '') // Remove list markers
    .replace(/^>\s+/gm, '') // Remove blockquote markers
    .replace(/\n{2,}/g, ' ') // Replace multiple newlines with space
    .trim();
}

/**
 * Converts a title to a URL-safe slug
 * "Hello World!" → "hello-world"
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special chars
    .replace(/\s+/g, '-') // Spaces → hyphens
    .replace(/-+/g, '-') // Multiple hyphens → one
    .trim();
}

/**
 * Creates a new entry markdown file on disk
 */
export function createEntry(data: {
  title: string;
  tags: string[];
  content: string;
}): Entry {
  const date = new Date().toISOString().split('T')[0]; // "2026-02-23"
  const slug = `${date}-${generateSlug(data.title)}`;

  const fileContent = matter.stringify(data.content, {
    title: data.title,
    date,
    tags: data.tags,
  });

  fs.writeFileSync(
    path.join(entriesDirectory, `${slug}.md`),
    fileContent,
    'utf8'
  );

  return { slug, date, ...data };
}

/**
 * Updates an existing entry (rewrites the file, preserving the original date)
 */
export function updateEntry(
  slug: string,
  data: { title: string; tags: string[]; content: string }
): Entry {
  const lastEditDate = new Date().toISOString().split('T')[0]; // "2026-02-23"
  const existing = getEntry(slug);
  if (!existing) throw new Error(`Entry not found: ${slug}`);

  const fileContent = matter.stringify(data.content, {
    date: existing.date,
    lastEditDate,
    tags: data.tags,
    title: data.title,
  });

  fs.writeFileSync(
    path.join(entriesDirectory, `${slug}.md`),
    fileContent,
    'utf8'
  );

  return { slug, date: existing.date, ...data };
}

/**
 * Deletes an entry file from disk
 */
export function deleteEntry(slug: string): void {
  const fullPath = path.join(entriesDirectory, `${slug}.md`);
  fs.unlinkSync(fullPath);
}
