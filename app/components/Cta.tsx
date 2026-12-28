import { DISCOVERY_CALL_LINK } from "@/lib/site";

// One path, everywhere: a discovery call. The self-serve build button that used to sit beside it was
// removed Dec 28 2026, on David's call.
//
// The button inverts on the dark sections. The brand navy is too close to the
// near-black navy ground to read as a button there, so on dark it becomes the light tint
// carrying deep-navy text. On light grounds it is the brand navy carrying white.

type Size = "md" | "lg";

const pad: Record<Size, string> = {
  md: "px-8 py-3 text-base",
  lg: "px-10 py-4 text-lg",
};

const base = "inline-block rounded font-semibold transition";

const onDark = `${base} bg-brand-tint text-ground hover:bg-[#9BAFE1]`;
const onLight = `${base} bg-brand text-white hover:bg-brand-dark`;

export function BookCall({ size = "md", on = "dark" }: { size?: Size; on?: "dark" | "light" }) {
  return (
    <a
      href={DISCOVERY_CALL_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`${on === "dark" ? onDark : onLight} ${pad[size]}`}
    >
      Book a Discovery Call
    </a>
  );
}

/** The closing section every interior page ends on. */
export function ClosingCta({
  heading = "Ready to Meet Your AI Sales Agent?",
  body = "Book a discovery call and we will show you exactly how it would be configured for your sales motion.",
}: {
  heading?: string;
  body?: string;
}) {
  return (
    <section id="book-demo" className="grid-dark-section py-24 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-xs uppercase tracking-widest text-brand-tint font-semibold mb-4">
          Get Started
        </p>
        <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">{heading}</h2>
        <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed max-w-3xl mx-auto">
          {body}
        </p>
        <BookCall size="lg" on="dark" />
      </div>
    </section>
  );
}
