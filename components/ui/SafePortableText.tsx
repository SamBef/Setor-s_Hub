import { PortableText, type PortableTextComponents } from '@portabletext/react';

// Security: never dangerouslySetInnerHTML — all rich text renders through this component.
// Links are sanitised — only http/https are allowed, everything else falls back to '#'.

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="font-sans text-base leading-relaxed mb-4 text-[var(--text)]">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2 className="font-serif text-2xl font-normal mb-3 text-[var(--heading)]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-serif text-xl font-normal mb-2 text-[var(--heading)]">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-[#2ABFA3] pl-4 italic text-[var(--text-muted)] mb-4">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc list-inside mb-4 space-y-1 text-[var(--text)]">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal list-inside mb-4 space-y-1 text-[var(--text)]">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="font-sans text-base">{children}</li>,
    number: ({ children }) => <li className="font-sans text-base">{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    em:     ({ children }) => <em className="italic">{children}</em>,
    link: ({ value, children }) => {
      const rawHref  = String(value?.href ?? '');
      const safeHref =
        rawHref.startsWith('https://') || rawHref.startsWith('http://')
          ? rawHref
          : '#';
      return (
        <a
          href={safeHref}
          rel="noopener noreferrer"
          target="_blank"
          className="text-[#2ABFA3] underline underline-offset-2 hover:text-[#1da890] transition-colors"
        >
          {children}
        </a>
      );
    },
  },
};

interface SafePortableTextProps {
  value: Parameters<typeof PortableText>[0]['value'];
  className?: string;
}

export function SafePortableText({ value, className = '' }: SafePortableTextProps) {
  if (!value) return null;
  return (
    <div className={className}>
      <PortableText value={value} components={components} />
    </div>
  );
}
