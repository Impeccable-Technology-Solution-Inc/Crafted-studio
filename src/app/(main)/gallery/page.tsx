import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import GallerySection from "@/components/sections/GallerySection";
import SectionHeading from "@/components/sections/SectionHeading";
import GalleryVideos from "@/components/ui/GalleryVideos";
import { galleryVideos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Recent work from the Crafted Studio chair — precision haircuts, signature beard grooming and timeless styles.",
  alternates: { canonical: "/gallery" },
};

/** Port of gallery.html, plus the shop's own clips under the photos. */
export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Recent Work" title="Gallery" image="/images/background/8.webp" />
      <GallerySection className="pb-0" />

      <section aria-label="Gallery videos">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6 offset-lg-3 text-center">
              <SectionHeading
                eyebrow="Fresh From The Chair"
                title="Cuts In Motion"
                body="Every angle, straight after the cut. Tap a clip to watch it full screen."
              />
            </div>
          </div>
          <div className="spacer-20" />
          <GalleryVideos videos={galleryVideos} />
        </div>
      </section>
    </>
  );
}
