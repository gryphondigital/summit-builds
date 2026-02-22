import {
  ArrowRight,
  Star,
  Phone,
  ChefHat,
  Bath,
  House,
  Ruler,
} from "lucide-react";
import Image from "next/image";

/* ──────────────────────────── Header ──────────────────────────── */
function Header() {
  return (
    <header className="flex items-center justify-between bg-[var(--color-dark)] px-14 py-5">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center bg-[var(--color-terracotta)]">
          <span className="font-heading text-xl font-bold text-[var(--color-cream)]">
            S
          </span>
        </div>
        <span className="font-heading text-base font-bold tracking-[2px] text-[var(--color-cream)]">
          SUMMIT BUILDS
        </span>
      </div>

      {/* Nav */}
      <nav className="flex items-center gap-8">
        {["SERVICES", "PORTFOLIO", "ABOUT", "CONTACT"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="font-heading text-xs font-semibold tracking-[1px] text-[var(--color-text-muted)] hover:text-[var(--color-cream)]"
          >
            {item}
          </a>
        ))}
      </nav>

      {/* CTA */}
      <a
        href="#estimate"
        className="flex items-center justify-center bg-[var(--color-terracotta)] px-6 py-3 font-heading text-xs font-semibold tracking-[1px] text-[var(--color-cream)]"
      >
        FREE ESTIMATE
      </a>
    </header>
  );
}

/* ──────────────────────────── Hero ──────────────────────────── */
function HeroSection() {
  return (
    <section className="flex h-[614px]">
      {/* Text */}
      <div className="flex flex-1 flex-col justify-center gap-8 px-14">
        <div className="flex items-center gap-2 bg-[var(--color-warm-gray)] px-4 py-2 w-fit">
          <span className="h-2 w-2 bg-[var(--color-terracotta)]" />
          <span className="font-heading text-[11px] font-semibold tracking-[1px] text-[var(--color-text-secondary)]">
            LICENSED &amp; INSURED SINCE 2005
          </span>
        </div>

        <h1 className="font-heading text-[64px] font-bold leading-[1.05] text-[var(--color-text-primary)]">
          Build the Home
          <br />
          You&apos;ve Always
          <br />
          Imagined
        </h1>

        <p className="max-w-[480px] font-body text-lg leading-[1.6] text-[var(--color-text-secondary)]">
          From custom new construction to whole-home renovations, we transform
          your vision into expertly crafted living spaces that stand the test of
          time.
        </p>

        <div className="flex items-center gap-4">
          <a
            href="#estimate"
            className="flex items-center gap-2.5 bg-[var(--color-terracotta)] px-8 py-4 font-heading text-[13px] font-semibold tracking-[1px] text-[var(--color-cream)]"
          >
            GET A FREE ESTIMATE
            <ArrowRight className="h-[18px] w-[18px]" />
          </a>
          <a
            href="#portfolio"
            className="flex items-center justify-center border-2 border-[var(--color-dark)] px-8 py-4 font-heading text-[13px] font-semibold tracking-[1px] text-[var(--color-text-primary)]"
          >
            VIEW OUR WORK
          </a>
        </div>
      </div>

      {/* Image */}
      <div className="relative w-[620px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1757840363532-87f144af7236?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="Modern home exterior"
          fill
          className="object-cover"
          priority
        />
      </div>
    </section>
  );
}

/* ──────────────────────────── Primary Services ──────────────────────────── */
const services = [
  {
    num: "01",
    title: "New Construction",
    desc: "Custom-built homes designed around your lifestyle. From foundation to finish, we manage every phase of new construction with precision and care.",
    img: "https://images.unsplash.com/photo-1732334776380-94ce3536cb44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    alt: "Modern kitchen interior",
  },
  {
    num: "02",
    title: "Room Additions",
    desc: "Expand your living space with seamless room additions that blend perfectly with your existing home architecture and increase your property value.",
    img: "https://images.unsplash.com/photo-1760067537064-b3a93d6e4bc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    alt: "Room addition project",
  },
  {
    num: "03",
    title: "Whole-Home Renovation",
    desc: "Complete home transformations that reimagine every room. We coordinate structural, electrical, plumbing, and finish work into one streamlined process.",
    img: "https://images.unsplash.com/photo-1724565843291-9cfbdd818ea6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    alt: "Home renovation",
  },
];

function PrimaryServices() {
  return (
    <section className="flex flex-col gap-12 px-14 py-20">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <span className="font-heading text-[11px] font-semibold tracking-[2px] text-[var(--color-terracotta)]">
          WHAT WE DO
        </span>
        <h2 className="font-heading text-[44px] font-bold leading-[1.1] text-[var(--color-text-primary)]">
          Expert Craftsmanship,
          <br />
          Exceptional Results
        </h2>
        <p className="max-w-[640px] font-body text-base leading-[1.6] text-[var(--color-text-secondary)]">
          We specialize in transforming homes through meticulous planning and
          superior construction. Every project receives the same uncompromising
          attention to detail.
        </p>
      </div>

      {/* Cards */}
      <div className="flex gap-6">
        {services.map((s) => (
          <div
            key={s.num}
            className="flex flex-1 flex-col overflow-hidden bg-[var(--color-warm-gray)]"
          >
            <div className="relative h-[280px] w-full overflow-hidden">
              <Image
                src={s.img}
                alt={s.alt}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-4 p-7">
              <span className="font-heading text-sm font-semibold tracking-[1px] text-[var(--color-terracotta)]">
                {s.num}
              </span>
              <h3 className="font-heading text-2xl font-bold text-[var(--color-text-primary)]">
                {s.title}
              </h3>
              <p className="font-body text-sm leading-[1.7] text-[var(--color-text-secondary)]">
                {s.desc}
              </p>
              <a
                href="#"
                className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[1px] text-[var(--color-text-primary)]"
              >
                LEARN MORE
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────────────────────── Stats ──────────────────────────── */
const stats = [
  { value: "250+", label: "PROJECTS COMPLETED", highlight: false },
  { value: "20", label: "YEARS EXPERIENCE", highlight: false },
  { value: "98%", label: "CLIENT SATISFACTION", highlight: true },
  { value: "$45M+", label: "IN COMPLETED PROJECTS", highlight: false },
];

function StatsSection() {
  return (
    <section className="flex items-center justify-between bg-[var(--color-dark)] px-14 py-16">
      {stats.map((s, i) => (
        <div key={s.label} className="flex flex-1 items-center">
          <div className="flex flex-1 flex-col items-center gap-2">
            <span
              className={`font-heading text-5xl font-bold ${
                s.highlight
                  ? "text-[var(--color-terracotta)]"
                  : "text-[var(--color-cream)]"
              }`}
            >
              {s.value}
            </span>
            <span className="font-heading text-[11px] font-semibold tracking-[1px] text-[var(--color-text-muted)]">
              {s.label}
            </span>
          </div>
          {i < stats.length - 1 && (
            <div className="h-20 w-px bg-[var(--color-divider)]" />
          )}
        </div>
      ))}
    </section>
  );
}

/* ──────────────────────────── Secondary Services ──────────────────────────── */
const secondaryServices = [
  {
    icon: ChefHat,
    title: "Kitchen\nRemodeling",
    desc: "Transform your kitchen into a functional and beautiful centerpiece of your home.",
  },
  {
    icon: Bath,
    title: "Bathroom\nRemodeling",
    desc: "Spa-inspired bathrooms that combine luxury finishes with practical design.",
  },
  {
    icon: House,
    title: "Exterior\nRemodeling",
    desc: "Siding, roofing, windows, and outdoor living spaces that elevate curb appeal.",
  },
  {
    icon: Ruler,
    title: "ADU &\nGuest Houses",
    desc: "Accessory dwelling units and guest houses for extra income or extended family.",
  },
];

function SecondaryServices() {
  return (
    <section className="flex flex-col gap-12 px-14 py-20">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-4">
          <span className="font-heading text-[11px] font-semibold tracking-[2px] text-[var(--color-terracotta)]">
            ALSO SPECIALIZING IN
          </span>
          <h2 className="font-heading text-4xl font-bold text-[var(--color-text-primary)]">
            More Ways We Can Help
          </h2>
        </div>
        <a
          href="#services"
          className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[1px] text-[var(--color-terracotta)]"
        >
          VIEW ALL SERVICES
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>

      {/* Cards */}
      <div className="flex gap-6">
        {secondaryServices.map((s) => (
          <div
            key={s.title}
            className="flex flex-1 flex-col gap-5 border border-[var(--color-border-light)] bg-[var(--color-warm-gray)] p-8"
          >
            <div className="flex h-12 w-12 items-center justify-center bg-[var(--color-dark)]">
              <s.icon className="h-6 w-6 text-[var(--color-cream)]" />
            </div>
            <h3 className="font-heading text-xl font-bold leading-[1.2] text-[var(--color-text-primary)] whitespace-pre-line">
              {s.title}
            </h3>
            <p className="font-body text-sm leading-[1.6] text-[var(--color-text-secondary)]">
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────────────────────── Testimonials ──────────────────────────── */
const testimonials = [
  {
    quote:
      "Summit Builds transformed our outdated 1970s ranch into a modern open-concept dream home. The attention to detail was incredible, and they finished on schedule.",
    name: "Sarah & James Mitchell",
    role: "Whole-Home Renovation",
  },
  {
    quote:
      "Our new ADU was completed in just four months. The team was professional, communicative, and delivered a space that exceeded our expectations in every way.",
    name: "Michael Torres",
    role: "New Construction",
  },
  {
    quote:
      "We added a 500 sq ft master suite and it looks like it was always part of the original house. Summit Builds' craftsmanship is truly unmatched in the area.",
    name: "Lisa & David Park",
    role: "Room Addition",
  },
];

function Testimonials() {
  return (
    <section className="flex flex-col gap-12 bg-[var(--color-warm-gray)] px-14 py-20">
      {/* Header */}
      <div className="flex flex-col items-center gap-4">
        <span className="font-heading text-[11px] font-semibold tracking-[2px] text-[var(--color-terracotta)]">
          CLIENT STORIES
        </span>
        <h2 className="font-heading text-4xl font-bold text-center text-[var(--color-text-primary)]">
          What Our Clients Say
        </h2>
      </div>

      {/* Cards */}
      <div className="flex gap-6">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="flex flex-1 flex-col gap-6 bg-[var(--color-cream)] p-8"
          >
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-[18px] w-[18px] fill-[var(--color-terracotta)] text-[var(--color-terracotta)]"
                />
              ))}
            </div>
            <p className="font-body text-base leading-[1.7] text-[var(--color-text-primary)]">
              {t.quote}
            </p>
            <div className="flex flex-col gap-1">
              <span className="font-heading text-sm font-semibold text-[var(--color-text-primary)]">
                {t.name}
              </span>
              <span className="font-body text-[13px] text-[var(--color-text-muted)]">
                {t.role}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────────────────────── CTA Section ──────────────────────────── */
function CTASection() {
  return (
    <section className="flex h-[433px] overflow-hidden">
      {/* Image */}
      <div className="relative flex-1 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1652990550645-c1fc90691ed2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="Construction work"
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-center gap-8 bg-[var(--color-dark)] px-14">
        <span className="font-heading text-[11px] font-semibold tracking-[2px] text-[var(--color-terracotta)]">
          READY TO START?
        </span>
        <h2 className="font-heading text-[44px] font-bold leading-[1.1] text-[var(--color-cream)]">
          Let&apos;s Build
          <br />
          Something
          <br />
          Extraordinary
        </h2>
        <p className="max-w-[460px] font-body text-base leading-[1.6] text-[var(--color-text-muted)]">
          Schedule a free consultation and estimate. We&apos;ll walk your
          property, discuss your vision, and provide a detailed proposal within
          48 hours.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="#consultation"
            className="flex items-center gap-2.5 bg-[var(--color-terracotta)] px-8 py-4 font-heading text-[13px] font-semibold tracking-[1px] text-[var(--color-cream)]"
          >
            SCHEDULE CONSULTATION
            <ArrowRight className="h-[18px] w-[18px]" />
          </a>
          <div className="flex items-center gap-2.5">
            <Phone className="h-[18px] w-[18px] text-[var(--color-text-muted)]" />
            <span className="font-heading text-sm font-medium text-[var(--color-text-muted)]">
              (555) 234-5678
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────── Footer ──────────────────────────── */
const footerCols = [
  {
    title: "SERVICES",
    links: [
      "New Construction",
      "Room Additions",
      "Whole-Home Renovation",
      "Kitchen Remodeling",
      "Bathroom Remodeling",
    ],
  },
  {
    title: "COMPANY",
    links: ["About Us", "Our Process", "Portfolio", "Careers", "Contact"],
  },
  {
    title: "CONTACT",
    links: [
      "(555) 234-5678",
      "info@summitbuilds.com",
      "123 Builder Lane",
      "Portland, OR 97201",
    ],
  },
];

function Footer() {
  return (
    <footer className="flex flex-col gap-12 bg-[var(--color-dark)] p-14">
      {/* Top */}
      <div className="flex justify-between">
        {/* Brand */}
        <div className="flex w-80 flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center bg-[var(--color-terracotta)]">
              <span className="font-heading text-lg font-bold text-[var(--color-cream)]">
                S
              </span>
            </div>
            <span className="font-heading text-sm font-bold tracking-[2px] text-[var(--color-cream)]">
              SUMMIT BUILDS
            </span>
          </div>
          <p className="max-w-[300px] font-body text-[13px] leading-[1.7] text-[var(--color-text-dim)]">
            Building exceptional homes with integrity, craftsmanship, and a
            commitment to exceeding expectations since 2005.
          </p>
        </div>

        {/* Columns */}
        <div className="flex gap-16">
          {footerCols.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <span className="font-heading text-[11px] font-semibold tracking-[1px] text-[var(--color-cream)]">
                {col.title}
              </span>
              {col.links.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="font-body text-[13px] text-[var(--color-text-dim)] hover:text-[var(--color-cream)]"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="h-px w-full bg-[var(--color-divider)]" />

      {/* Bottom */}
      <div className="flex items-center justify-between">
        <span className="font-body text-xs text-[var(--color-text-secondary)]">
          2025 Summit Builds. All rights reserved.
        </span>
        <div className="flex gap-6">
          {["Privacy Policy", "Terms of Service", "License #OR-12345"].map(
            (link) => (
              <a
                key={link}
                href="#"
                className="font-body text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-cream)]"
              >
                {link}
              </a>
            )
          )}
        </div>
      </div>
    </footer>
  );
}

/* ──────────────────────────── Page ──────────────────────────── */
export default function Home() {
  return (
    <main className="mx-auto max-w-[1182px]">
      <Header />
      <HeroSection />
      <PrimaryServices />
      <StatsSection />
      <SecondaryServices />
      <Testimonials />
      <CTASection />
      <Footer />
    </main>
  );
}
