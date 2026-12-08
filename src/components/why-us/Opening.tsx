import { Container } from '@/components/ui/Container';
import { WHY_US_OPENING } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { grey, ink, t } from './type';

/**
 * "Why us?" "Fair question." The full stop is the light from the logo, dropping into place:
 * the only time the logo's light appears on the page.
 */
export function Opening() {
  const words = WHY_US_OPENING.heading.split(' ');
  return (
    <section aria-labelledby="why-us-heading">
      <Container className="pt-16 sm:pt-24 lg:pt-32">
        <h1 id="why-us-heading" className={cn(t.hero, ink)}>
          {/* The last word and its full stop never part company. */}
          {words.slice(0, -1).join(' ')}{' '}
          <span className="whitespace-nowrap">
            {words.at(-1)}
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
    </section>
  );
}
