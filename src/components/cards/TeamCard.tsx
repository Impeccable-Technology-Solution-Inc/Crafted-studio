import Reveal from "@/components/ui/Reveal";
import { type TeamMember } from "@/lib/site";

/**
 * A barber tile.
 *
 * The template's version stacked two portraits and cross-faded them on hover.
 * The shop has not sent a portrait per barber yet — and the one barber photo
 * in the batch is unattributed — so the tile carries a monogram on the shop's
 * dark ground instead of a face it cannot name. It is a deliberate placeholder,
 * not a broken image: square, centred, and the same shape a portrait will take.
 *
 * When the photographs arrive, give each `team` entry an `image` (and a
 * `hoverImage` if there are two) and render them here in place of the
 * monogram; the surrounding card is unchanged. The original is in the history
 * of the commit that replaced it.
 */
export default function TeamCard({ member, delay = 0 }: { member: TeamMember; delay?: number }) {
  return (
    <Reveal className="col-lg-3 col-md-6" delay={delay}>
      <article className="hover rounded-1 relative overflow-hidden text-light bg-dark-2 h-100">
        <div
          className="d-flex align-items-center justify-content-center"
          style={{ aspectRatio: "1122 / 1402" }}
        >
          <span
            className="id-color fw-bold lh-1 d-block"
            style={{ fontSize: "clamp(4rem, 9vw, 7rem)", letterSpacing: "0.04em" }}
            aria-hidden="true"
          >
            {member.initials}
          </span>
        </div>

        <div className="abs px-3 py-4 bottom-0 z-3 w-100 text-center">
          <h3
            className="mb-1 lh-1"
            // Four across from lg up: sized so the longest name still fits a card.
            style={{ fontSize: "clamp(20px, 1.7vw, 26px)", textWrap: "balance" }}
          >
            {member.name}
          </h3>
          <div className="id-color">{member.role}</div>
        </div>

        <div className="gradient-edge-bottom h-50" />
      </article>
    </Reveal>
  );
}
