import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import SectionContainer from '@/components/SectionContainer';
import AnimatedTitle from '@/components/AnimatedTitle';
import notesData from '@/assets/static/json/notes.json';
import Link from 'next/link';
import { readFile } from 'fs/promises';
import { join } from 'path';
import ReactMarkdown from 'react-markdown';
import type { Components } from 'react-markdown';
import clsx from 'clsx';
import CopyCodeBlock from '@/components/CopyCodeBlock';
import { markdownRemarkPlugins, markdownRehypePlugins } from '@/lib/markdown';
import { isValidElement, type HTMLAttributes, type ReactNode } from 'react';
import { formatDate } from '@/lib/utils';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl, pageMetadata } from '@/lib/site';
import X100VIArticle from '@/components/X100VIArticle';

export const revalidate = 3600;
export const dynamicParams = true;

interface Note {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  readTime: string;
  body: string;
}

interface NotePageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function getNote(slug: string): Promise<Note | null> {
  const note = (notesData as Array<Omit<Note, 'body'>>).find((item) => item.slug === slug);
  if (!note) return null;

  let body = '';
  try {
    body = await readFile(
      join(process.cwd(), 'src', 'assets', 'content', 'notes', `${slug}.md`),
      'utf-8'
    );
  } catch {
    // Metadata-only entries can still render their excerpt.
  }

  return { ...note, body };
}

export async function generateStaticParams() {
  return (notesData as Array<{ slug: string }>).map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = (notesData as Array<Omit<Note, 'body'>>).find((item) => item.slug === slug);

  if (!note) {
    return pageMetadata('Note not found', 'The requested note could not be found.', `/notes/${slug}`);
  }

  return {
    ...pageMetadata(note.title, note.excerpt, `/notes/${slug}`),
    openGraph: {
      type: 'article',
      url: absoluteUrl(`/notes/${slug}`),
      title: note.title,
      description: note.excerpt,
      siteName: 'Andrew Ho',
      publishedTime: note.date,
      authors: ['Andrew Ho'],
    },
  };
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = await getNote(slug);

  if (!note) {
    notFound();
  }

  type MarkdownCodeProps = HTMLAttributes<HTMLElement> & {
    inline?: boolean;
    children?: ReactNode;
  };

  function extractText(node: ReactNode): string {
    if (typeof node === 'string' || typeof node === 'number') {
      return String(node);
    }
    if (!node) {
      return '';
    }
    if (Array.isArray(node)) {
      return node.map(extractText).join('');
    }
    if (isValidElement<{ children?: ReactNode }>(node)) {
      return extractText(node.props.children);
    }
    return '';
  }

  function extractCodeBlockFromPre(node: ReactNode): {
    code: string;
    className?: string;
  } | null {
    const candidate = Array.isArray(node) ? node[0] : node;
    if (isValidElement<{ children?: ReactNode; className?: string }>(candidate)) {
      return {
        code: extractText(candidate.props.children).replace(/\n$/, ''),
        className: candidate.props.className,
      };
    }
    if (typeof candidate === 'string' || typeof candidate === 'number') {
      return {
        code: String(candidate).replace(/\n$/, ''),
      };
    }
    return null;
  }

  const noteMarkdownComponents: Components = {
    h1: ({ node, className, ...props }) => (
      <h1
        className={clsx(
          'text-3xl font-medium mt-10 mb-4 text-gray-900 dark:text-gray-100',
          className
        )}
        {...props}
      />
    ),
    h2: ({ node, className, ...props }) => (
      <h2
        className={clsx(
          'text-2xl font-medium mt-8 mb-3 text-gray-900 dark:text-gray-100',
          className
        )}
        {...props}
      />
    ),
    h3: ({ node, className, ...props }) => (
      <h3
        className={clsx(
          'text-xl font-medium mt-6 mb-2 text-gray-900 dark:text-gray-100',
          className
        )}
        {...props}
      />
    ),
    p: ({ node, className, ...props }) => (
      <p
        className={clsx(
          'mb-3 leading-relaxed text-gray-700 dark:text-gray-300',
          className
        )}
        {...props}
      />
    ),
    a: ({ node, className, ...props }) => (
      <a
        className={clsx(
          'text-blue-600 hover:text-blue-800 dark:text-gray-200 dark:hover:text-white underline transition-colors',
          className
        )}
        {...props}
      />
    ),
    code: (props) => {
      const { inline, className, children, ...rest } =
        props as MarkdownCodeProps;

      return (
        <code
          className={clsx(
            'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200 px-1.5 py-0.5 rounded text-sm font-mono',
            className
          )}
          {...rest}
        >
          {children}
        </code>
      );
    },
    pre: ({ node, children }) => {
      const block = extractCodeBlockFromPre(children);
      if (!block) {
        return null;
      }
      return <CopyCodeBlock code={block.code} className={block.className} />;
    },
    ul: ({ node, className, ...props }) => (
      <ul
        className={clsx(
          'list-disc pl-5 mb-3 text-gray-700 dark:text-gray-300 space-y-1.5',
          className
        )}
        {...props}
      />
    ),
    ol: ({ node, className, ...props }) => (
      <ol
        className={clsx(
          'list-decimal pl-5 mb-3 text-gray-700 dark:text-gray-300 space-y-1.5',
          className
        )}
        {...props}
      />
    ),
    li: ({ node, className, ...props }) => (
      <li
        className={clsx(
          'leading-relaxed text-gray-700 dark:text-gray-300',
          className
        )}
        {...props}
      />
    ),
    blockquote: ({ node, className, ...props }) => (
      <blockquote
        className={clsx(
          'border-l-4 border-gray-300 dark:border-gray-700 pl-4 italic text-gray-600 dark:text-gray-300 mb-4',
          className
        )}
        {...props}
      />
    ),
    table: ({ node, className, ...props }) => (
      <div className="my-6 overflow-x-auto">
        <table
          className={clsx(
            'w-full min-w-[680px] border-collapse text-left text-sm',
            className
          )}
          {...props}
        />
      </div>
    ),
    thead: ({ node, className, ...props }) => (
      <thead
        className={clsx(
          'border-b border-gray-300 dark:border-gray-700',
          className
        )}
        {...props}
      />
    ),
    tbody: ({ node, className, ...props }) => (
      <tbody
        className={clsx(
          'divide-y divide-gray-200 dark:divide-gray-800',
          className
        )}
        {...props}
      />
    ),
    tr: ({ node, className, ...props }) => (
      <tr className={clsx('align-top', className)} {...props} />
    ),
    th: ({ node, className, ...props }) => (
      <th
        className={clsx(
          'px-3 py-2 text-sm font-semibold leading-tight text-gray-900 dark:text-gray-100',
          className
        )}
        {...props}
      />
    ),
    td: ({ node, className, ...props }) => (
      <td
        className={clsx(
          'px-3 py-2 leading-relaxed text-gray-700 dark:text-gray-300',
          className
        )}
        {...props}
      />
    ),
  };

  return (
    <main className="w-full overflow-hidden text-gray-900 dark:text-gray-100">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: note.title,
          description: note.excerpt,
          datePublished: note.date,
          author: { '@type': 'Person', name: 'Andrew Ho', url: absoluteUrl('/about') },
          mainEntityOfPage: absoluteUrl(`/notes/${slug}`),
        }}
      />
      <Navbar />

      <div className="flex justify-center align-center flex-col pt-32">
        <SectionContainer>
          <div className="w-full text-left py-20 max-w-3xl">
            {/* Back link */}
            <Link
              href="/notes"
              className="text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-gray-100 text-sm font-mono mb-6 inline-block transition-colors"
            >
              ← Notes
            </Link>

            {/* Note header */}
            <header className="mb-8">
              <AnimatedTitle>
                <h1 className="sm:text-4xl text-3xl font-medium -tracking-wider leading-tight mb-4 text-gray-900 dark:text-gray-100">
                  {note.title}
                </h1>
              </AnimatedTitle>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-gray-600 dark:text-gray-400 text-xs font-mono">
                <time dateTime={note.date}>{formatDate(note.date)}</time>
                {note.readTime && (
                  <>
                    <span className="hidden sm:inline">•</span>
                    <span>{note.readTime}</span>
                  </>
                )}
              </div>
            </header>

            {/* Note content */}
            <article className="prose dark:prose-invert max-w-none">
              {slug === 'x100vi-film-simulation-loadout' ? (
                <X100VIArticle />
              ) : (
                <ReactMarkdown
                  components={noteMarkdownComponents}
                  remarkPlugins={markdownRemarkPlugins}
                  rehypePlugins={markdownRehypePlugins}
                >
                  {note.body}
                </ReactMarkdown>
              )}
            </article>
          </div>
        </SectionContainer>
      </div>
    </main>
  );
}
