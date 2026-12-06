import { Container } from '@/components/ui/Container';
import CardSphere from '@/components/ui/todo-card-sphere';
import { Eyebrow } from '@/components/ui/Eyebrow';

export function ChallengeSection() {
  return (
    <section
      id="challenge"
      aria-labelledby="challenge-heading"
      className="bg-[#BFE0FA] py-14 text-[var(--text-on-light)] lg:py-20"
    >
      <Container size="wide">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,4fr)] lg:gap-8">
          <div className="space-y-6 lg:self-center">
            <Eyebrow>THE CHALLENGE</Eyebrow>
            <h2 id="challenge-heading" className="text-display-section font-medium">
              Your to-do list has a to-do list.
            </h2>
            <p className="text-body-lead text-[var(--text-body)]">
              Trend reports. Tech packs. Factory calls. Sample revisions. Extra hands? 404: Not
              found.
            </p>
            <p className="text-body-lead font-medium text-[var(--text-on-light)]">
              Bring your vision. We’ll bring the people who can move it forward.
            </p>
          </div>
          <div className="h-[min(110vw,520px)] min-h-[360px] w-full lg:h-[min(74vh,820px)] lg:min-h-[620px]">
            <CardSphere />
          </div>
        </div>
      </Container>
    </section>
  );
}
