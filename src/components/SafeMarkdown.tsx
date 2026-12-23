import type { ReactNode } from 'react';

interface SafeMarkdownProps {
  markdown: string;
  tone?: 'dark' | 'light';
}

function renderInline(text: string, keyPrefix: string, isLight: boolean): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\((https?:\/\/[^)]+)\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIdx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong
          key={`${keyPrefix}-b-${partIdx}`}
          className={`font-semibold ${isLight ? 'text-[#0C2233]' : 'text-[#F2F5F3]'}`}
        >
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={`${keyPrefix}-c-${partIdx}`}
          className={`rounded px-1.5 py-0.5 font-mono text-[0.82em] ${
            isLight
              ? 'bg-[#E0F2FE] text-[#0369A1]'
              : 'bg-[#131A17] text-emerald-300'
          }`}
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('[') && match[2]) {
      const labelMatch = /^\[([^\]]+)\]/.exec(token);
      nodes.push(
        <a
          key={`${keyPrefix}-a-${partIdx}`}
          href={match[2]}
          target="_blank"
          rel="noopener noreferrer"
          className={`underline underline-offset-4 ${
            isLight
              ? 'text-[#0284C7] hover:text-[#0369A1]'
              : 'text-emerald-400 hover:text-emerald-300'
          }`}
        >
          {labelMatch ? labelMatch[1] : token}
        </a>,
      );
    }
    lastIndex = match.index + token.length;
    partIdx += 1;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export function SafeMarkdown({ markdown, tone = 'dark' }: SafeMarkdownProps) {
  const isLight = tone === 'light';
  const lines = markdown.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().startsWith('```')) {
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      blocks.push(
        <pre
          key={`code-${i}`}
          className={`my-4 overflow-x-auto rounded-lg border p-4 font-mono text-xs leading-relaxed ${
            isLight
              ? 'border-[#CBE1F2] bg-[#EDF5FB] text-[#0F2A3F]'
              : 'border-[#1D2723] bg-[#080B0A] text-[#CBD5D0]'
          }`}
        >
          <code>{codeLines.join('\n')}</code>
        </pre>,
      );
      i += 1;
      continue;
    }

    if (!line.trim()) {
      i += 1;
      continue;
    }

    const headingMatch = /^(#{1,4})\s+(.*)$/.exec(line);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = headingMatch[2].replace(/#+\s*$/, '').trim();
      const colorClass = isLight ? 'text-[#0C2233]' : 'text-[#F2F5F3]';
      const className =
        level === 1
          ? `font-display text-xl font-semibold mt-6 mb-2.5 first:mt-0 ${colorClass}`
          : level === 2
            ? `font-display text-base font-semibold mt-5 mb-2 ${colorClass}`
            : `font-display text-sm font-semibold mt-4 mb-1.5 ${colorClass}`;
      blocks.push(
        <h4 key={`h-${i}`} className={className}>
          {renderInline(content, `h-${i}`, isLight)}
        </h4>,
      );
      i += 1;
      continue;
    }

    if (/^[-*_]{3,}$/.test(line.trim())) {
      blocks.push(
        <hr
          key={`hr-${i}`}
          className={`my-5 ${isLight ? 'border-[#CBE1F2]' : 'border-[#1D2723]'}`}
        />,
      );
      i += 1;
      continue;
    }

    if (/^[-*+]\s+/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*+]\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ul
          key={`ul-${i}`}
          className={`my-3 space-y-1.5 pl-4 text-sm list-disc ${
            isLight ? 'text-[#335166]' : 'text-[#96A49E]'
          }`}
        >
          {items.map((item, idx) => (
            <li key={`li-${idx}`} className="leading-relaxed">
              {renderInline(item, `ul-${i}-${idx}`, isLight)}
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s+/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ol
          key={`ol-${i}`}
          className={`my-3 space-y-1.5 pl-4 text-sm list-decimal ${
            isLight ? 'text-[#335166]' : 'text-[#96A49E]'
          }`}
        >
          {items.map((item, idx) => (
            <li key={`oli-${idx}`} className="leading-relaxed">
              {renderInline(item, `ol-${i}-${idx}`, isLight)}
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('```') &&
      !/^[-*+]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push(
      <p
        key={`p-${i}`}
        className={`my-2.5 text-sm leading-[1.7] ${
          isLight ? 'text-[#335166]' : 'text-[#96A49E]'
        }`}
      >
        {renderInline(paraLines.join(' '), `p-${i}`, isLight)}
      </p>,
    );
  }

  return <div className="max-w-none">{blocks}</div>;
}
