import TeamCard from "@/components/cards/TeamCard";
import SectionHeading from "./SectionHeading";
import { team } from "@/lib/site";

/**
 * The shop's barbers. Out of the site for a while, because the template's Sam,
 * Leo and Max were invented; back now that there are two real names to show.
 *
 * Four barbers, so the cards run four across on large screens and two by two
 * below that, which leaves no half-empty row.
 */
export default function TeamSection({
  withHeading = false,
  className,
}: {
  withHeading?: boolean;
  className?: string;
}) {
  return (
    <section id="section-team" className={className} aria-label="Our barbers">
      <div className="container">
        {withHeading ? (
          <>
            <div className="row g-4 gx-5 align-items-center justify-content-center text-center">
              <div className="col-lg-6">
                {/* Not "for every gentleman", as the template had it: the
                    shop's price list is half women's services. */}
                <SectionHeading
                  eyebrow="Our Team"
                  title="Meet Our Barbers"
                  body="The chair is theirs. Precision cutting, fades, beard work, colour and treatments — book with whoever suits the service you are after."
                />
              </div>
            </div>
            <div className="spacer-20" />
          </>
        ) : null}

        <div className="row g-4 justify-content-center">
          {team.map((member, i) => (
            <TeamCard key={member.name} member={member} delay={i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
}
