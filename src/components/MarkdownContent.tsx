'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function rehypeCheckboxIndex() {
  return (tree: any) => {
    let index = 0;
    function walk(node: any) {
      if (
        node.type === 'element' &&
        node.tagName === 'input' &&
        node.properties?.type === 'checkbox'
      ) {
        node.properties.dataCheckboxIndex = index++;
      }
      if (node.children) {
        for (const child of node.children) walk(child);
      }
    }
    walk(tree);
  };
}

function toggleCheckboxAt(markdown: string, index: number): string {
  let count = 0;
  return markdown.replace(
    /^(\s*[-*+] \[)( |x)(\])/gim,
    (match, pre, state, post) => {
      if (count++ === index) {
        return `${pre}${state === ' ' ? 'x' : ' '}${post}`;
      }
      return match;
    }
  );
}

interface Props {
  slug: string;
  initialContent: string;
  title: string;
  tags: string[];
}

export function MarkdownContent({ slug, initialContent, title, tags }: Props) {
  const [content, setContent] = useState(initialContent);

  const handleToggle = async (index: number) => {
    const newContent = toggleCheckboxAt(content, index);
    setContent(newContent);
    await fetch(`/api/entries/${slug}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, tags, content: newContent }),
    });
  };

  const components = {
    input: (
      props: React.InputHTMLAttributes<HTMLInputElement> & {
        'data-checkbox-index'?: number;
      }
    ) => {
      if (props.type === 'checkbox') {
        const idx = props['data-checkbox-index'] ?? 0;
        return (
          <input
            {...props}
            disabled={false}
            onChange={() => handleToggle(idx)}
          />
        );
      }
      return <input {...props} />;
    },
  };

  return (
    <div className="markdown">
      <ReactMarkdown
        skipHtml
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeCheckboxIndex]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
