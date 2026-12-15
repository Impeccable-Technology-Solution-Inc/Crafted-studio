// Central content config for the whole site. Every string the visitor reads
// lives here, so swapping the demo copy for a real shop's details is a one-file
// change — no component hardcodes content.

export const site = {
  name: "Crafted Studio",
  tagline: "Barbershop & Hair Salon",
  description:
    "We craft precision haircuts, signature beard grooming, and refined styling that elevate your confidence through expert craftsmanship and timeless barbering tradition.",
  email: "crafted.studio@outlook.com",
  /**
   * Phorest, the shop's booking system. Bookings are not handled on this site,
   * so every "Book" button is an external link to here rather than a route —
   * change this one string if the shop ever moves booking system.
   */
  bookingUrl: "https://phorest.com/book/salons/craftedstudio",
  address: {
    line1: "2003-1480 Dakota Street",
    line2: "Winnipeg, Manitoba R2N 3Y7",
  },
  copyright: "Copyright © 2026 Crafted Studio. All Rights Reserved.",
  /** Site credit in the footer's bottom bar. */
  poweredBy: { name: "Impeccable Technology Solutions Inc", href: "https://itsinc.ca/" },
} as const;

/**
 * The grand-opening announcement popup.
 *
 * `endsAt` is when it stops showing: the close of Sunday's hours in Winnipeg
 * (6 PM CST = midnight UTC). After that the component renders nothing, so it
 * does not need to be removed by hand the moment the day is over — though it is
 * worth deleting with the next content change.
 */
export const grandOpening = {
  /** Start of the day itself, Winnipeg time — switches the copy to "today". */
  startsAt: "2026-11-29T00:00:00-06:00",
  endsAt: "2026-11-29T18:00:00-06:00",
  weekday: "Sunday",
  day: "29",
  month: "November",
  hours: "10 AM – 6 PM",
  body: "We're opening our doors on Dakota Street. Come see the shop, meet the barbers and be one of the first in the chair.",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Crafted+Studio+1480+Dakota+Street+Winnipeg+MB",
} as const;

/**
 * A `tel:` URI for a number written the way the shop writes it.
 *
 * RFC 3966 wants digits (and a leading +), not "(204) 952-4150" — the brackets
 * and the space are display formatting. Android dialers in particular can drop
 * everything after an unexpected character, so the displayed number and the
 * dialled one are built separately: this takes the display string and keeps
 * only what can be dialled.
 */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const social = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/craftedstudio_1/",
    icon: "fa-brands fa-instagram",
  },
] as const;

/*
 * `teamSocial` lived here: Facebook, X and Instagram icons on every barber's
 * card, all three pointing at "#". Three dead links per barber is worse than
 * none, and the shop has one real account, which the footer already carries.
 * Give each barber their own handle and this can come back per-person.
 */

export const nav = [
  { label: "Home", href: "/", section: "#section-intro" },
  { label: "About Us", href: "/about", section: "#section-about" },
  { label: "Services", href: "/services", section: "#section-services" },
  { label: "Gallery", href: "/gallery", section: "#section-gallery" },
  { label: "Booking", href: "/booking", section: "#section-booking" },
  { label: "Blog", href: "/blog", section: "/blog" },
] as const;

export const footerNav = [
  { label: "About", section: "#section-about" },
  { label: "Services", section: "#section-services" },
  { label: "Gallery", section: "#section-gallery" },
  { label: "Booking", section: "#section-booking" },
] as const;

export type MenuItem = {
  name: string;
  /** Display price, e.g. "$45", "From $45", "Free", "By consultation". */
  price: string;
  /** Approximate appointment length; omitted where the shop hasn't set one. */
  duration?: string;
};

export type MenuCategory = { title: string; items: MenuItem[] };

/**
 * The full price list shown on /services, and the source of the booking form's
 * service picker. "From" marks the shop's "starting at" prices; colour services
 * without a listed price are quoted at the (free) consultation.
 */
export const serviceMenu: MenuCategory[] = [
  {
    title: "Men's",
    items: [
      { name: "Classic Haircut", price: "$45", duration: "45 min" },
      { name: "Fade Haircut", price: "$47", duration: "45 min" },
      { name: "Classic Haircut & Beard", price: "$55", duration: "1 hr" },
      { name: "Fade Haircut & Beard", price: "$58", duration: "1 hr" },
      { name: "Buzz & Beard", price: "$47", duration: "1 hr" },
      { name: "Buzz Haircut", price: "$28", duration: "30 min" },
      { name: "Youth Classic (0–13)", price: "$35", duration: "45 min" },
      { name: "Youth Fade (0–13)", price: "$38", duration: "45 min" },
      { name: "Head Shave", price: "$50", duration: "45 min" },
      { name: "Beard Shave", price: "$45", duration: "45 min" },
      { name: "Head Shave & Beard", price: "$60", duration: "1 hr" },
      { name: "Head Shave & Beard Shave", price: "$65", duration: "1 hr 15 min" },
      { name: "Beard", price: "$25", duration: "30 min" },
    ],
  },
  {
    title: "Women's",
    items: [
      { name: "Haircut, Wash & Style", price: "From $45", duration: "1 hr" },
      { name: "Bang Trim", price: "$20", duration: "15 min" },
    ],
  },
  {
    title: "Treatments",
    items: [
      { name: "Women's Perm", price: "From $200", duration: "2 hr" },
      { name: "Men's Perm", price: "$120", duration: "2 hr" },
      { name: "Men's Perm & Haircut", price: "$160", duration: "3 hr" },
    ],
  },
  {
    title: "Colour",
    items: [
      { name: "Colour Consultation", price: "Free", duration: "15 min" },
      { name: "Root Touch-Up", price: "From $150", duration: "1 hr 30 min" },
      { name: "Full Head Colour", price: "By consultation", duration: "1 hr 30 min" },
      { name: "Partial Highlights", price: "By consultation", duration: "3 hr" },
      { name: "Colour Correction", price: "By consultation", duration: "3 hr" },
      { name: "Full Highlights", price: "By consultation", duration: "3 hr" },
      { name: "Balayage", price: "By consultation", duration: "3 hr" },
      { name: "Men's Hair Colour", price: "From $70", duration: "1 hr" },
    ],
  },
];

/** Every bookable service name, in menu order — the booking form's options. */
export const bookableServices = serviceMenu.flatMap((category) =>
  category.items.map((item) => item.name),
);

function menuItem(name: string): MenuItem {
  for (const category of serviceMenu) {
    const item = category.items.find((i) => i.name === name);
    if (item) return item;
  }
  // Fails the build rather than shipping a featured card with no price.
  throw new Error(`featuredServices: "${name}" is not in serviceMenu`);
}

/**
 * The shop's priority services, shown as image cards on the homepage and at
 * the top of /services. Price and duration come from `serviceMenu`, so a price
 * change there updates the card too.
 */
export const featuredServices = [
  {
    name: "Classic Haircut & Beard",
    blurb: "A classic haircut finished with a beard trim and shape-up, all in one appointment.",
    image: "/images/services/5.webp",
  },
  {
    name: "Fade Haircut",
    blurb: "A fade blended to the length you want, finished with clean, sharp detailing.",
    image: "/images/services/3.webp",
  },
  {
    name: "Haircut, Wash & Style",
    blurb: "A women's haircut with a wash and styling to finish.",
    image: "/images/services/1.webp",
  },
].map((service, i) => ({
  ...menuItem(service.name),
  ...service,
  number: String(i + 1).padStart(2, "0"),
}));

/**
 * The shop's real barbers, replacing the template's invented Sam, Leo and Max.
 *
 * The portraits are the shop's own, sent one file per person with the name
 * written under each, so every face here is matched to its name by the shop
 * and not by us. They are cropped to the card's 1122×1402. `initials` stays as
 * the monogram TeamCard falls back to for an entry without an `image`.
 *
 * Roles are what the shop gave us. "Master Barber" and "Fade Specialist" were
 * the template's inventions, so neither is claimed here. Max Zhang arrived
 * with the portraits and no role; "Barber" is assumed until the shop says.
 */
export const team: readonly { name: string; role: string; initials: string; image?: string }[] = [
  { name: "Mekhi Catipon", role: "Barber", initials: "MC", image: "/images/team/mekhi-catipon.jpg" },
  { name: "Akash Anand", role: "Barber", initials: "AA", image: "/images/team/akash-anand.jpg" },
  { name: "Angelo Apale", role: "Barber", initials: "AA", image: "/images/team/angelo-apale.jpg" },
  { name: "Jessabelle Caraulia", role: "Barber", initials: "JC", image: "/images/team/jessabelle-caraulia.jpg" },
  { name: "Max Zhang", role: "Barber", initials: "MZ", image: "/images/team/max-zhang.jpg" },
];

export const testimonials = [
  {
    quote:
      "Crafted Studio never disappoints. The atmosphere is relaxed, the service is excellent, and the haircut always comes out looking fresh. Definitely my new favorite barbershop in town.",
    name: "Michael Harris",
    service: "Classic Haircut",
    rating: "5.0",
    image: "/images/testimonial/1.webp",
  },
  {
    quote:
      "Great service from start to finish. The barber understood the style I wanted and delivered an incredibly clean cut. You can really tell they care about quality and customer satisfaction.",
    name: "Daniel Cooper",
    service: "Modern Fade",
    rating: "5.0",
    image: "/images/testimonial/2.webp",
  },
  {
    quote:
      "I had an amazing experience at Crafted Studio. The staff was welcoming, the shop looked great, and my haircut turned out better than expected. I’ll definitely be coming back again soon.",
    name: "James Wilson",
    service: "Premium Styling",
    rating: "5.0",
    image: "/images/testimonial/3.webp",
  },
  {
    quote:
      "If you’re looking for a professional barbershop, Crafted Studio is the place to go. Excellent attention to detail, great conversation, and a haircut that looks fresh for days.",
    name: "Ethan Brooks",
    service: "Skin Fade",
    rating: "5.0",
    image: "/images/testimonial/4.webp",
  },
  {
    quote:
      "The attention to detail is incredible. From the consultation to the final touch, everything felt precise and effortless. I always leave feeling confident and looking my best.",
    name: "Daniel Carter",
    service: "Classic Cut",
    rating: "5.0",
    image: "/images/testimonial/5.webp",
  },
  {
    quote:
      "Great atmosphere, skilled barbers, and an even better cut. Crafted Studio has become my go-to place for a proper haircut, and the experience is always worth the visit.",
    name: "James Wilson",
    service: "Beard Trim",
    rating: "5.0",
    image: "/images/testimonial/6.webp",
  },
] as const;

/** The four testimonials the homepage shows, from the six written below. */
export const homeTestimonials = testimonials.slice(0, 4);

/**
 * The shop's own work, sent by the salon — these replace the template's stock
 * photography, which showed a different shop entirely.
 *
 * They are phone photos taken at the chair, so they are portrait and all of a
 * size; the grid gives every tile the same width and lets the height follow,
 * which suits them better than the mixed landscape crops that were here.
 * Served as JPEG rather than WebP: next/image re-encodes to AVIF/WebP on the
 * way out (see next.config.ts), so the source format costs nothing.
 */
export const gallery = [
  { src: "/images/gallery/work-1.jpg", alt: "Textured crop with a tapered back", width: 850, height: 1527 },
  { src: "/images/gallery/work-2.jpg", alt: "Textured fringe and a tapered neckline", width: 850, height: 1516 },
  { src: "/images/gallery/work-3.jpg", alt: "Mid-length layered cut with a soft taper", width: 851, height: 1522 },
  { src: "/images/gallery/work-4.jpg", alt: "Low fade with a sharp line-up", width: 850, height: 1529 },
  { src: "/images/gallery/work-5.jpg", alt: "Layered cut with a shaped full beard", width: 850, height: 1516 },
  { src: "/images/gallery/work-6.jpg", alt: "Short textured crop", width: 850, height: 1518 },
  { src: "/images/gallery/work-7.jpg", alt: "Skin fade with a hard part and a textured top", width: 1170, height: 1560 },
  { src: "/images/gallery/work-8.jpg", alt: "Textured mullet with a low taper", width: 850, height: 1386 },
  { src: "/images/gallery/work-9.jpg", alt: "Curly fringe with a mid taper", width: 850, height: 1488 },
  { src: "/images/gallery/work-10.jpg", alt: "Curly top with a burst fade", width: 850, height: 1345 },
  { src: "/images/gallery/work-11.jpg", alt: "Side-swept cut with a faded, shaped beard", width: 850, height: 1139 },
  // Stills from the clips in `galleryVideos`, one per clip, so the cuts also
  // show in this grid (and on the homepage, which has no video section).
  { src: "/images/gallery/clip-1.jpg", alt: "Curly top with a low taper", width: 576, height: 1024 },
  { src: "/images/gallery/clip-2.jpg", alt: "Classic taper, swept back", width: 576, height: 1024 },
  { src: "/images/gallery/clip-3.jpg", alt: "Wavy flow with a taper", width: 576, height: 1024 },
  { src: "/images/gallery/clip-4.jpg", alt: "Textured curls and a burst fade", width: 576, height: 1024 },
  { src: "/images/gallery/clip-5.jpg", alt: "Textured crop with a taper", width: 576, height: 1024 },
  { src: "/images/gallery/clip-6.jpg", alt: "Textured fringe with a low fade", width: 576, height: 1024 },
  { src: "/images/gallery/clip-7.jpg", alt: "Textured crop with a drop taper", width: 576, height: 1024 },
  // A shop shot rather than a cut. The alt text names nobody on purpose: the
  // batch did not say which barber is in it, and a caption is a claim.
  { src: "/images/gallery/shop-1.jpg", alt: "A barber on the floor at Crafted Studio", width: 1536, height: 2048 },
] as const;

/**
 * Short clips of finished cuts, shown under the photos on /gallery. Phone
 * video from the chair, so portrait 9:16; re-encoded to 576×1024 H.264 with
 * the audio stripped (it plays muted on a loop anyway). `poster` is a still
 * from each clip so the grid paints before any video loads.
 */
export const galleryVideos = [
  { src: "/videos/gallery/cut-1.mp4", poster: "/videos/gallery/cut-1.jpg", title: "Curly top with a low taper" },
  { src: "/videos/gallery/cut-2.mp4", poster: "/videos/gallery/cut-2.jpg", title: "Classic taper, swept back" },
  { src: "/videos/gallery/cut-3.mp4", poster: "/videos/gallery/cut-3.jpg", title: "Wavy flow with a taper" },
  { src: "/videos/gallery/cut-4.mp4", poster: "/videos/gallery/cut-4.jpg", title: "Textured curls and a burst fade" },
  { src: "/videos/gallery/cut-5.mp4", poster: "/videos/gallery/cut-5.jpg", title: "Textured crop with a taper" },
  { src: "/videos/gallery/cut-6.mp4", poster: "/videos/gallery/cut-6.jpg", title: "Textured fringe with a low fade" },
  { src: "/videos/gallery/cut-7.mp4", poster: "/videos/gallery/cut-7.jpg", title: "Textured crop with a drop taper" },
] as const;

export const hours = [
  { day: "Monday", value: "10:00 AM – 08:00 PM", closed: false },
  { day: "Tuesday", value: "10:00 AM – 08:00 PM", closed: false },
  { day: "Wednesday", value: "10:00 AM – 08:00 PM", closed: false },
  { day: "Thursday", value: "10:00 AM – 08:00 PM", closed: false },
  { day: "Friday", value: "10:00 AM – 08:00 PM", closed: false },
  { day: "Saturday", value: "10:00 AM – 06:00 PM", closed: false },
  { day: "Sunday", value: "10:00 AM – 06:00 PM", closed: false },
] as const;

export const marqueeItems = [
  "Sharp Cuts",
  "Clean Fades",
  "Classic Shaves",
  "Beard Styling",
  "Luxury Grooming",
  "Modern Barber",
] as const;

/**
 * What a first-time visitor can expect, on /about. Placeholder wording until
 * the shop supplies its own — nothing here is a claim the site can verify.
 */
export const values = [
  {
    icon: "icofont-cut",
    title: "Precision First",
    body: "Every cut starts with a consultation. We look at how your hair grows and how you style it before a blade touches it, so the shape still works three weeks later.",
  },
  {
    icon: "icofont-leaf",
    title: "Clean Throughout",
    body: "Tools are sanitised between every client, capes and towels are fresh, and the chair is wiped down before you sit in it. No exceptions, no shortcuts.",
  },
  {
    icon: "icofont-diamond",
    title: "Products That Earn It",
    body: "We use what we would put in our own hair. Ask what is on the shelf and you will get an honest answer, including when the cheaper tub does the same job.",
  },
  {
    icon: "icofont-clock-time",
    title: "Your Time Respected",
    body: "Appointments are spaced so nobody is rushed and nobody is kept waiting. Book the slot, arrive, and leave when you expected to.",
  },
] as const;

/*
 * There was a `history` timeline here — 1998 "First Chair", 2005, 2015, and
 * "Crafted Studio Today" — rendered by HistorySection on /about. Every date in
 * it was the template's, describing a shop that never existed, so renaming the
 * business inside it only made the fiction harder to spot. Data, section and
 * the /about hero's "Since 1998" are all gone.
 *
 * If the shop wants a real timeline, write it from real dates; the pinned
 * side-scrolling band it used is still in HorizontalScroll, which the reviews
 * section drives.
 */

/** Headlines the default hero cycles through — a sample of the shop's services. */
export const heroHeadlines = [
  "Classic Haircuts",
  "Fade Haircuts",
  "Colour & Balayage",
  "Men's & Women's Perms",
] as const;

/**
 * Captions for the full-slider homepage variant. Both of the template's slides
 * carry the same copy over different backdrops.
 */
export const heroSlideCaption = {
  title: "Sharp Cuts, Timeless Style, Premium Grooming Experience",
  body: "From classic cuts to modern styles, our expert barbers deliver precision grooming and personalized care so you always look your best.",
} as const;

export const heroSlides = ["/images/slider/3.webp", "/images/slider/4.webp"] as const;

/** The static-image hero variant's own copy. */
export const heroStatic = {
  eyebrow: "Welcome",
  title: "Classic Craft Modern Barber Excellence",
  body: "Experience premium barber services with expert barbers, modern techniques, and personalized grooming designed to keep you looking sharp, confident, and ready for every occasion.",
  image: "/images/background/6.webp",
  proof: "Trusted by 10,000+ Happy Clients",
  rating: "5.0",
  avatars: [
    "/images/testimonial/1.webp",
    "/images/testimonial/2.webp",
    "/images/testimonial/3.webp",
  ],
} as const;

/** Background images behind the default homepage hero. */
export const heroBackgrounds = ["/images/slider/1.webp", "/images/slider/2.webp"] as const;

export type FeaturedService = (typeof featuredServices)[number];
export type TeamMember = (typeof team)[number];
export type Testimonial = (typeof testimonials)[number];
export type GalleryImage = (typeof gallery)[number];
