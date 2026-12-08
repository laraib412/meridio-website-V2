import { Container } from '@/components/ui/Container';
import { WHY_US_MEDIA, WHY_US_OPENING } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { MediaTile } from './MediaTile';
import { grey, ink, t } from './type';

/**
 * "Why us?" "Fair question." The full stop is the light from the logo, dropping into place:
 * the only time the logo's light appears on the page. Then the work, in big tiles.
 */
export function Opening() {
  const [video, photoA, photoB] = WHY_US_MEDIA.opening;
  return (
    <section aria-labelledby="why-us-heading">
      <Container className="pt-16 pb-12 sm:pt-24 lg:pt-32 lg:pb-20">
        <h1 id="why-us-heading" className={cn(t.hero, ink)}>
          {/* The last word and its full stop never part company. */}
          {WHY_US_OPENING.heading.split(' ').slice(0, -1).join(' ')}{' '}
          <span className="whitespace-nowrap">
            {WHY_US_OPENING.heading.split(' ').at(-1)}
            <span className="sr-only">.</span>
            <span
              aria-hidden="true"
              className="why-dot house-stop relative top-[0.015em] ml-[0.05em] inline-block size-[0.19em]"
            />
          </span>
        </h1>
        <p className={cn(t.lead, grey, 'mt-8 max-w-[30ch] lg:mt-10')}>
          <span className={ink}>{WHY_US_OPENING.lead}</span> {WHY_US_OPENING.body}
        </p>
      </Container>
      <Container>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:h-[min(46rem,62vw)] lg:grid-cols-12 lg:grid-rows-2">
          <MediaTile
            slot={video}
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="col-span-2 aspect-[4/5] sm:aspect-[16/10] lg:col-span-8 lg:row-span-2 lg:aspect-auto"
          />
          <MediaTile
            slot={photoA}
            sizes="(min-width: 1024px) 33vw, 50vw"
            className="aspect-[3/4] lg:col-span-4 lg:aspect-auto"
          />
          <MediaTile
            slot={photoB}
            sizes="(min-width: 1024px) 33vw, 50vw"
            className="aspect-[3/4] lg:col-span-4 lg:aspect-auto"
          />
        </div>
      </Container>
    </section>
  );
}
