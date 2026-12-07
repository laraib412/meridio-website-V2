import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { JOURNAL_ARTICLES } from '@/content/journal';

export const metadata: Metadata = {
  title: 'Journal',
  description:
    'Meridio’s reading of fashion, colour, sourcing and the decisions behind a collection.',
};

export default function JournalPage() {
  return (
    <div className="bg-white text-[var(--text-on-light)]">
      <Container className="pb-24 pt-20 sm:pt-28">
        <header className="mx-auto mb-16 max-w-3xl text-center sm:mb-20">
          <h1 className="text-5xl font-medium leading-[1.05] tracking-[-0.055em] sm:text-7xl">
            Journal
          </h1>
        </header>

        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {JOURNAL_ARTICLES.map((article) => (
            <article key={article.slug} className="group">
              <Link href={`/journal/${article.slug}`} className="block">
                <div className="overflow-hidden bg-[#f1f2f0]">
                  <Image
                    src={article.hero.src}
                    alt={article.hero.alt}
                    width={1600}
                    height={1067}
                    sizes="(min-width: 768px) 48vw, 100vw"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
                  />
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-on-light-muted)]">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={article.publishedAt}>{article.dateLabel}</time>
                </div>
                <h2 className="mt-3 max-w-[22ch] text-3xl font-medium leading-[1.13] tracking-[-0.04em] sm:text-4xl">
                  {article.title}
                </h2>
                <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[var(--text-body)]">
                  {article.description}
                </p>
                <span className="mt-5 inline-block border-b border-current pb-1 text-sm font-medium">
                  Read article
                </span>
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
