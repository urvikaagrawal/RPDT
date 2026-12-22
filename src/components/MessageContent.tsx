import React from 'react';

interface MessageContentProps {
  text: string;
  isUser?: boolean;
}

const URL_REGEX = /(https?:\/\/[^\s)]+)/g;

function renderInline(line: string, keyPrefix: string, isUser?: boolean): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const boldParts = line.split(/(\*\*[^*]+\*\*)/g);

  boldParts.forEach((part, bIdx) => {
    const isBold = part.startsWith('**') && part.endsWith('**') && part.length > 4;
    const rawText = isBold ? part.slice(2, -2) : part;

    const urlParts = rawText.split(URL_REGEX);
    urlParts.forEach((chunk, uIdx) => {
      if (!chunk) return;
      if (chunk.startsWith('https://') || chunk.startsWith('http://')) {
        const cleanUrl = chunk.replace(/[.,;]+$/, '');
        const trailing = chunk.slice(cleanUrl.length);
        nodes.push(
          <a
            key={`${keyPrefix}-${bIdx}-${uIdx}`}
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`underline underline-offset-2 break-all ${
              isUser ? 'text-white hover:text-white/80' : 'text-forest hover:text-forest-hover'
            }`}
          >
            {cleanUrl}
          </a>,
        );
        if (trailing) {
          nodes.push(<span key={`${keyPrefix}-${bIdx}-${uIdx}-t`}>{trailing}</span>);
        }
      } else if (isBold) {
        nodes.push(
          <strong key={`${keyPrefix}-${bIdx}-${uIdx}`} className="font-semibold">
            {chunk}
          </strong>,
        );
      } else {
        nodes.push(<span key={`${keyPrefix}-${bIdx}-${uIdx}`}>{chunk}</span>);
      }
    });
  });

  return nodes;
}

export function MessageContent({ text, isUser = false }: MessageContentProps) {
  const lines = text.split('\n');
  const blocks: React.ReactNode[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i += 1;
      continue;
    }

    // Bullet list
    if (/^[-*•]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="list-disc pl-5 space-y-1.5 my-2">
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInline(item, `ul-${i}-${idx}`, isUser)}
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // Numbered list
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="list-decimal pl-5 space-y-1.5 my-2">
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInline(item, `ol-${i}-${idx}`, isUser)}
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    blocks.push(
      <p key={`p-${i}`} className="leading-relaxed my-1.5 first:mt-0 last:mb-0">
        {renderInline(line, `p-${i}`, isUser)}
      </p>,
    );
    i += 1;
  }

  return <div className="text-[15px] max-w-prose break-words">{blocks}</div>;
}
