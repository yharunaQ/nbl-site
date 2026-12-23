'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface LyricsBlockProps {
  lyrics: string;
  title: string;
}

export default function LyricsBlock({ lyrics, title }: LyricsBlockProps) {
  const [message, setMessage] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(lyrics);
      setMessage('コピーしました');
    } catch {
      setMessage('歌詞を選択してコピーしてください');
    }
  };

  return (
    <section
      aria-label={title + 'の歌詞'}
      className="border-y border-slate-300 py-6 text-slate-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold">歌詞</h2>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-11 items-center gap-2 px-1 text-sm font-semibold text-teal-900"
        >
          {message === 'コピーしました' ? <Check size={16} /> : <Copy size={16} />} 歌詞をコピー
        </button>
      </div>
      <p role="status" className="text-right text-sm text-teal-900">
        {message}
      </p>
      <div
        lang="ja"
        className="mt-4 space-y-6 text-base leading-8 [overflow-wrap:anywhere] sm:text-lg sm:leading-9"
      >
        {lyrics.split('\n\n').map((verse, i) => (
          <p className="whitespace-pre-wrap" key={i}>
            {verse}
          </p>
        ))}
      </div>
    </section>
  );
}
