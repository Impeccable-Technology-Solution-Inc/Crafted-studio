import Image from "next/image";

import Reveal from "@/components/ui/Reveal";
import { type TeamMember } from "@/lib/site";

/**
 * A barber tile.
 *
 * Shows the barber's portrait when the `team` entry has an `image`. An entry
 * without one gets a monogram on the shop's dark ground instead — a deliberate
 * placeholder, the same shape a portrait takes, for a barber whose photo has
 * not arrived yet.
 */
export default function TeamCard({ member, delay = 0 }: { member: TeamMember; delay?: number }) {
  return (
    <Reveal className="col-lg-3 col-md-6" delay={delay}>
      <article className="hover rounded-1 relative overflow-hidden text-light bg-dark-2 h-100">
        <div
          className="d-flex align-items-center justify-content-center"
          style={{ aspectRatio: "1122 / 1402" }}
        >
          {member.image ? (
            <Image
              src={member.image}
              alt={`${member.name}, ${member.role} at Crafted Studio`}
              width={1122}
              height={1402}
              sizes="(min-width: 992px) 25vw, (min-width: 768px) 50vw, 100vw"
              className="w-100 h-100 d-block"
              style={{ objectFit: "cover" }}
            />
          ) : (
            <span
              className="id-color fw-bold lh-1 d-block"
              style={{ fontSize: "clamp(4rem, 9vw, 7rem)", letterSpacing: "0.04em" }}
              aria-hidden="true"
            >
              {member.initials}
            </span>
          )}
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
