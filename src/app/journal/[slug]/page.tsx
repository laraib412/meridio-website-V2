import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { getJournalArticle, JOURNAL_ARTICLES, type JournalImage } from '@/content/journal';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) return { title: 'Article not found' };
  return {
    title: article.title,
    description: article.description,
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
    },
  };
}

function EditorialImage({ image }: { image: JournalImage }) {
  return (
    <figure className="my-12 sm:my-16">
      <Image
        src={image.src}
        alt={image.alt}
        width={1600}
        height={1067}
        sizes="(min-width: 920px) 920px, 100vw"
        className="aspect-[3/2] w-full object-cover"
      />
      <figcaption className="mt-3 text-xs leading-relaxed text-[var(--text-on-light-muted)]">
        {image.caption} Photograph:{' '}
        <a
          href={image.creditUrl}
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2 hover:text-[var(--text-on-light)]"
        >
          {image.credit}
        </a>
      </figcaption>
    </figure>
  );
}

export default async function JournalArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) notFound();

  return (
    <div className="bg-white pb-24 text-[var(--text-on-light)]">
      <Container className="pt-8 sm:pt-12">
        <Link
          href="/journal"
          className="inline-block border-b border-current pb-1 text-sm font-medium transition-opacity hover:opacity-60"
        >
          Back to Journal
        </Link>
      </Container>

      <article>
        <header className="mx-auto max-w-5xl px-[var(--gutter-x)] pb-12 pt-14 text-center sm:pb-16 sm:pt-20">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-on-light-muted)]">
            {article.category}
          </p>
          <h1 className="mx-auto mt-5 max-w-[21ch] text-4xl font-medium leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            {article.title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text-body)] sm:text-xl">
            {article.description}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-x-3 gap-y-1 text-sm text-[var(--text-on-light-muted)]">
            <span>By Meridio</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt}>{article.dateLabel}</time>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
        </header>

        <Container size="narrow">
          <EditorialImage image={article.hero} />
          <div className="mx-auto max-w-[45rem]">
            <p className="border-b border-[var(--border-light)] pb-10 text-xl font-medium leading-[1.55] tracking-[-0.015em] sm:text-2xl">
              {article.lead}
            </p>

            {article.sections.map((section) => (
              <section key={section.heading} className="pt-11 sm:pt-14">
                <h2 className="mb-5 text-2xl font-medium leading-tight tracking-[-0.035em] sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="space-y-5 text-[1.0625rem] leading-[1.75] text-[var(--text-body)] sm:text-lg">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.text}>
                      {paragraph.text}{' '}
                      {paragraph.sourceUrl ? (
                        <a
                          href={paragraph.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="whitespace-nowrap text-sm font-medium text-[var(--text-on-light)] underline underline-offset-4"
                        >
                          {paragraph.sourceLabel} ↗
                        </a>
                      ) : null}
                    </p>
                  ))}
                </div>
                {section.image ? <EditorialImage image={section.image} /> : null}
              </section>
            ))}

            <aside className="mt-16 border-t border-[var(--border-light)] pt-7">
              <h2 className="text-sm font-medium">Sources</h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-body)]">
                {article.sources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4 hover:text-[var(--text-on-light)]"
                    >
                      {source.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </Container>
      </article>
    </div>
  );
}
