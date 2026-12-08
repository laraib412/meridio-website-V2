import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { WHY_US_HERO } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { HeroScene } from './scenes';
import { grey, ink, t } from './type';

/** Opening: one line, one sentence about us, one button, and the logo as an object. */
export function WhyUsHero() {
  return (
    <section aria-labelledby="why-us-heading" className="relative overflow-hidden">
      <Container className="grid items-center gap-y-4 pt-14 pb-16 sm:pt-20 lg:grid-cols-12 lg:gap-x-8 lg:pt-24 lg:pb-28">
        <div className="relative z-10 lg:col-span-7">
          <h1 id="why-us-heading" className={cn(t.display1, ink)}>
            {WHY_US_HERO.headingLines.map((line, i) => (
              <span key={line} className="sm:block">
                {line}
                {i < WHY_US_HERO.headingLines.length - 1 ? ' ' : ''}
              </span>
            ))}
          </h1>
          <p className={cn(t.lead, grey, 'mt-8 max-w-[27ch] lg:mt-12')}>
            <span className={ink}>{WHY_US_HERO.lead}</span> {WHY_US_HERO.body}
          </p>
          <ButtonLink href={WHY_US_HERO.cta.href} size="lg" className="mt-9 lg:mt-12">
            {WHY_US_HERO.cta.label}
          </ButtonLink>
        </div>
        <div className="-mx-[var(--gutter-x)] sm:mx-0 lg:col-span-5">
          <HeroScene className="mx-auto block h-auto w-full max-w-[34rem] lg:-mr-[12%] lg:w-[118%] lg:max-w-none" />
        </div>
      </Container>
    </section>
  );
}
