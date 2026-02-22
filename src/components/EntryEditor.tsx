'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamic import to avoid SSR issues with the editor
const MDEditor = dynamic(() => import('@uiw/react-md-editor'), { ssr: false });

interface EntryEditorProps {
  onSave: (data: { title: string; tags: string[]; content: string }) => void;
  initialTitle?: string;
  initialTags?: string[];
  initialContent?: string;
}

export const EntryEditor = ({
  onSave,
  initialTitle = '',
  initialTags = [],
  initialContent = '',
}: EntryEditorProps) => {
  const [title, setTitle] = useState(initialTitle);
  const [tagsInput, setTagsInput] = useState(initialTags.join(', '));
  const [content, setContent] = useState(initialContent);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setError(null);
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    if (!content.trim()) {
      setError('Content is required.');
      return;
    }
    setIsSaving(true);
    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    try {
      onSave({ title, tags, content });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Title */}
      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="form-label">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What did you learn today?"
          required
          className="form-input"
        />
      </div>

      {/* Tags */}
      <div className="flex flex-col gap-2">
        <label htmlFor="tags" className="form-label">
          Tags{' '}
          <span className="font-normal text-gray-400">(comma-separated)</span>
        </label>
        <input
          id="tags"
          type="text"
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
          placeholder="nextjs, typescript, learning"
          className="form-input"
        />
      </div>

      {/* Markdown Editor */}
      <div className="flex flex-col gap-2">
        <label className="form-label">Content</label>
        <MDEditor
          value={content}
          onChange={(val) => setContent(val ?? '')}
          height={400}
        />
      </div>

      {/* Save Button */}
      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        className="btn-primary self-end px-6 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={isSaving}
      >
        {isSaving ? 'Saving...' : 'Save Entry'}
      </button>
    </form>
  );
};
