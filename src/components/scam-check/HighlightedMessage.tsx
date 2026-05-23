import type { ReactNode } from 'react';
import type { SuspiciousPhrase } from '@/types/scamCheck';

interface HighlightedMessageProps {
  text: string;
  phrases: SuspiciousPhrase[];
}

/** Renders original message with suspicious spans highlighted */
export function HighlightedMessage({ text, phrases }: HighlightedMessageProps) {
  if (!phrases.length) {
    return (
      <pre className="whitespace-pre-wrap font-sans text-sm text-gray-300 leading-relaxed">
        {text}
      </pre>
    );
  }

  const sorted = [...phrases].sort((a, b) => a.start - b.start);
  const parts: ReactNode[] = [];
  let cursor = 0;

  sorted.forEach((p, i) => {
    if (p.start > cursor) {
      parts.push(<span key={`t-${i}`}>{text.slice(cursor, p.start)}</span>);
    }
    parts.push(
      <mark
        key={`h-${i}`}
        title={p.reason}
        className="bg-cyber-danger/25 text-cyber-danger border-b border-cyber-danger/50 px-0.5 rounded"
      >
        {p.text}
      </mark>
    );
    cursor = Math.max(cursor, p.end);
  });

  if (cursor < text.length) {
    parts.push(<span key="end">{text.slice(cursor)}</span>);
  }

  return (
    <pre className="whitespace-pre-wrap font-sans text-sm text-gray-300 leading-relaxed">
      {parts}
    </pre>
  );
}
