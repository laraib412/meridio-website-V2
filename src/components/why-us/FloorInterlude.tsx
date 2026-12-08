import { Container } from '@/components/ui/Container';
import { WHY_US_MEDIA } from '@/content/why-us';
import { MediaTile } from './MediaTile';

/** Between the room and the checks: the floor, where the approved sample meets production. */
export function FloorInterlude() {
  return (
    <Container>
      <MediaTile
        slot={WHY_US_MEDIA.floor}
        sizes="100vw"
        className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]"
      />
    </Container>
  );
}
