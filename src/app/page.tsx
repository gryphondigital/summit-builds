import {
  Phone,
  Mail,
  Hammer,
  FileText,
  Mountain,
  DollarSign,
  ShieldCheck,
  Warehouse,
  House,
  Building,
  MapPin,
} from "lucide-react";
import Image from "next/image";

/* ──────────────────────────── Top Bar ──────────────────────────── */
function TopBar() {
  return (
    <div className="flex h-10 items-center justify-end gap-6 bg-[var(--color-navy)] px-20">
      <div className="flex items-center gap-2">
        <Phone className="h-3.5 w-3.5 text-[var(--color-orange)]" />
        <span className="font-body text-[13px] font-semibold text-white">
          (650) 224-3052
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Mail className="h-3.5 w-3.5 text-[var(--color-orange)]" />
        <span className="font-body text-[13px] font-semibold text-white">
          ed@aci.build
        </span>
      </div>
      <span className="font-body text-[11px] font-medium tracking-[1px] text-[var(--color-text-body-dark)]">
        CSLB #1041528
      </span>
    </div>
  );
}

/* ──────────────────────────── Header ──────────────────────────── */
function Header() {
  return (
    <header className="flex h-20 items-center justify-between bg-white px-20">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded bg-[var(--color-navy)]">
          <span className="font-body text-[16px] font-black tracking-[1px] text-[var(--color-orange)]">
            ACI
          </span>
        </div>
        <div className="flex flex-col">
          <span className="font-body text-[15px] font-extrabold tracking-[2px] text-[var(--color-navy)]">
            ARREGLO CONSTRUCTION
          </span>
          <span className="font-body text-[11px] font-medium text-[var(--color-text-body)]">
            General Contractor — Pacifica, CA
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex items-center gap-8">
        {["Services", "Process", "Costs", "Service Areas"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
            className="font-body text-sm font-semibold text-[var(--color-navy)] hover:text-[var(--color-orange)]"
          >
            {item}
          </a>
        ))}
        <a
          href="#consultation"
          className="flex items-center gap-2 rounded bg-[var(--color-orange)] px-7 py-3 font-body text-[13px] font-bold tracking-[1px] text-white hover:opacity-90"
        >
          <Phone className="h-4 w-4" />
          FREE CONSULTATION
        </a>
      </nav>
    </header>
  );
}

/* ──────────────────────────── Hero ──────────────────────────── */
function HeroSection() {
  return (
    <section className="relative h-[620px] w-full">
      <Image
        src="https://images.unsplash.com/photo-1702886882034-26837b1d0fde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
        alt="Modern ADU construction"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1B2A4AEE] via-[#1B2A4ABB] to-[#1B2A4A99]" />
      <div className="relative flex h-full flex-col justify-center gap-6 px-20 pt-5">
        <div className="w-fit rounded-sm bg-[var(--color-orange)] px-4 py-1.5">
          <span className="font-body text-xs font-bold tracking-[2px] text-white">
            PENINSULA&apos;S TRUSTED ADU BUILDER
          </span>
        </div>
        <h1 className="max-w-[700px] font-body text-[52px] font-black leading-[1.1] text-white">
          ADU Construction on the
          <br />
          San Francisco Peninsula
        </h1>
        <p className="max-w-[640px] font-body text-lg leading-[1.6] text-[var(--color-text-light)]">
          Designed, permitted, and built by one team. Custom detached, attached,
          and garage conversion ADUs — from foundation to certificate of
          occupancy.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="tel:6502243052"
            className="flex items-center gap-2.5 rounded bg-[var(--color-orange)] px-9 py-4 font-body text-[15px] font-bold tracking-[1px] text-white hover:opacity-90"
          >
            <Phone className="h-[18px] w-[18px]" />
            CALL (650) 224-3052
          </a>
          <a
            href="#evaluation"
            className="rounded border-2 border-white px-9 py-4 font-body text-[15px] font-bold tracking-[1px] text-white hover:bg-white/10"
          >
            FREE SITE EVALUATION
          </a>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────── Intro Section ──────────────────────────── */
function IntroSection() {
  return (
    <section className="flex w-full gap-[60px] p-20">
      {/* Left Content */}
      <div className="flex flex-1 flex-col gap-6">
        <span className="font-body text-[13px] font-bold tracking-[3px] text-[var(--color-orange)]">
          WHY BUILD AN ADU?
        </span>
        <h2 className="font-body text-[36px] font-extrabold leading-[1.2] text-[var(--color-navy)]">
          Your Peninsula property can do more for you
        </h2>
        <div className="h-1 w-[60px] bg-[var(--color-orange)]" />
        <p className="font-body text-[16px] leading-[1.7] text-[var(--color-text-muted)]">
          Your home on the Peninsula is probably worth over a million dollars.
          California law says you can add a fully permitted, rentable dwelling
          unit — one that generates $2,000 to $3,000+ per month in rental income
          and increases your property value.
        </p>
        <p className="font-body text-[16px] leading-[1.7] text-[var(--color-text-muted)]">
          ACI is a general contractor based in Pacifica that builds ADUs from
          the ground up — foundation, framing, retaining walls, utility
          connections, structural engineering. We handle design, permitting, and
          construction under one contract.
        </p>
        <span className="font-body text-lg font-bold text-[var(--color-navy)]">
          One team. One point of contact. One timeline.
        </span>
      </div>

      {/* Quote Form */}
      <div className="flex w-[420px] shrink-0 flex-col gap-5 rounded-lg bg-[var(--color-navy)] p-9">
        <h3 className="font-body text-[22px] font-extrabold leading-[1.3] tracking-[1px] text-white">
          REQUEST A FREE
          <br />
          SITE EVALUATION
        </h3>
        <p className="font-body text-sm leading-[1.5] text-[var(--color-text-body-dark)]">
          We&apos;ll assess your lot and give you a realistic scope, timeline,
          and cost estimate.
        </p>
        <input
          type="text"
          placeholder="Full Name"
          className="h-12 w-full rounded bg-white/[0.06] px-4 font-body text-sm text-[var(--color-text-body)] placeholder:text-[var(--color-text-body)] focus:outline-none"
        />
        <input
          type="tel"
          placeholder="Phone Number"
          className="h-12 w-full rounded bg-white/[0.06] px-4 font-body text-sm text-[var(--color-text-body)] placeholder:text-[var(--color-text-body)] focus:outline-none"
        />
        <input
          type="email"
          placeholder="Email Address"
          className="h-12 w-full rounded bg-white/[0.06] px-4 font-body text-sm text-[var(--color-text-body)] placeholder:text-[var(--color-text-body)] focus:outline-none"
        />
        <input
          type="text"
          placeholder="Property Address"
          className="h-12 w-full rounded bg-white/[0.06] px-4 font-body text-sm text-[var(--color-text-body)] placeholder:text-[var(--color-text-body)] focus:outline-none"
        />
        <button
          type="button"
          className="flex h-[52px] w-full items-center justify-center rounded bg-[var(--color-orange)] font-body text-sm font-bold tracking-[1px] text-white hover:opacity-90"
        >
          SCHEDULE MY FREE CONSULTATION
        </button>
      </div>
    </section>
  );
}

/* ──────────────────────────── ADU Types ──────────────────────────── */
const aduTypes = [
  {
    title: "Detached ADU",
    size: "400 – 1,200 sq ft",
    desc: "A standalone structure with its own entrance, utilities, and foundation. Ideal for maximum privacy and highest rental income. Commands the best rents because it feels like an independent home.",
    img: "https://images.unsplash.com/photo-1719324924230-63781a3f18b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
  {
    title: "Attached ADU",
    size: "400 – 800 sq ft",
    desc: "Shares a wall with your existing home — a room addition designed as an independent unit. Lower costs by sharing foundation and utilities. Perfect for multigenerational living.",
    img: "https://images.unsplash.com/photo-1747752420131-555c782b9814?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
  {
    title: "Garage Conversion",
    size: "400 – 500 sq ft",
    desc: "Transform your existing garage into a livable dwelling. Fastest and most cost-effective option — the shell already exists. No replacement parking required under California law.",
    img: "https://images.unsplash.com/photo-1758565811522-86b7ba4d5300?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
];

function ADUTypesSection() {
  return (
    <section
      id="services"
      className="flex flex-col items-center gap-12 bg-[var(--color-navy-deep)] px-20 py-20"
    >
      <span className="font-body text-[13px] font-bold tracking-[3px] text-[var(--color-orange)]">
        OUR ADU SERVICES
      </span>
      <h2 className="font-body text-[40px] font-extrabold tracking-[-0.5px] text-white">
        Three Types of ADUs We Build
      </h2>
      <p className="max-w-[600px] text-center font-body text-[17px] leading-[1.6] text-[var(--color-text-body-dark)]">
        The right type depends on your lot, your budget, your goals, and what
        your property can support.
      </p>

      <div className="flex w-full gap-6">
        {aduTypes.map((adu) => (
          <div
            key={adu.title}
            className="flex flex-1 flex-col overflow-hidden rounded-lg bg-[var(--color-navy-card)]"
          >
            <div className="relative h-[220px] w-full">
              <Image
                src={adu.img}
                alt={adu.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-4 p-7">
              <h3 className="font-body text-[22px] font-extrabold text-white">
                {adu.title}
              </h3>
              <span className="font-body text-[13px] font-semibold tracking-[1px] text-[var(--color-orange)]">
                {adu.size}
              </span>
              <p className="font-body text-sm leading-[1.7] text-[var(--color-text-body-dark)]">
                {adu.desc}
              </p>
              <a
                href="#"
                className="font-body text-sm font-semibold text-[var(--color-orange)] hover:underline"
              >
                Learn more →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────────────────────── Process ──────────────────────────── */
const steps = [
  {
    num: "1",
    title: "Site Evaluation",
    desc: "We visit your property, assess the grade, setbacks, utility points, and existing structures. You'll leave with a clear picture of what's possible.",
    tag: "FREE",
  },
  {
    num: "2",
    title: "Design & Engineering",
    desc: "Floor plans, elevations, structural engineering, geotechnical reports, and Title 24 energy calculations — all coordinated under one roof.",
  },
  {
    num: "3",
    title: "Permitting",
    desc: "Complete permit application, plan check responses, and follow-ups. We know every Peninsula city's process and track the 60-day approval clock.",
  },
  {
    num: "4",
    title: "Construction",
    desc: "Our crew handles foundation, framing, and retaining walls directly. We coordinate MEP, insulation, drywall, finishes, and landscaping. 6–10 months typical.",
  },
  {
    num: "5",
    title: "Inspections & C.O.",
    desc: "We schedule every inspection — foundation, framing, MEP, insulation, drywall, and final. Project isn't done until you have your Certificate of Occupancy.",
  },
];

function ProcessSection() {
  return (
    <section
      id="process"
      className="flex flex-col items-center gap-12 bg-[var(--color-light)] px-20 py-20"
    >
      <span className="font-body text-[13px] font-bold tracking-[3px] text-[var(--color-orange)]">
        OUR PROCESS
      </span>
      <h2 className="text-center font-body text-[40px] font-extrabold tracking-[-0.5px] text-[var(--color-navy)]">
        From Your First Call to Certificate of Occupancy
      </h2>
      <div className="h-1 w-[60px] bg-[var(--color-orange)]" />

      {/* Row 1: steps 1-3 */}
      <div className="flex w-full gap-6">
        {steps.slice(0, 3).map((step) => (
          <div
            key={step.num}
            className="flex flex-1 flex-col gap-4 rounded-lg border border-[var(--color-border)] bg-white p-8"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-orange)]">
              <span className="font-body text-lg font-bold text-white">
                {step.num}
              </span>
            </div>
            <h3 className="font-body text-lg font-bold text-[var(--color-navy)]">
              {step.title}
            </h3>
            <p className="font-body text-sm leading-[1.7] text-[var(--color-text-body)]">
              {step.desc}
            </p>
            {step.tag && (
              <span className="font-body text-xs font-bold tracking-[1px] text-[var(--color-green)]">
                {step.tag}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Row 2: steps 4-5 */}
      <div className="flex w-full justify-center gap-6">
        {steps.slice(3).map((step) => (
          <div
            key={step.num}
            className="flex w-[400px] flex-col gap-4 rounded-lg border border-[var(--color-border)] bg-white p-8"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-orange)]">
              <span className="font-body text-lg font-bold text-white">
                {step.num}
              </span>
            </div>
            <h3 className="font-body text-lg font-bold text-[var(--color-navy)]">
              {step.title}
            </h3>
            <p className="font-body text-sm leading-[1.7] text-[var(--color-text-body)]">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────────────────────── Cost Section ──────────────────────────── */
const costCards = [
  {
    icon: Warehouse,
    title: "Garage Conversion",
    price: "$150K – $250K+",
    desc: "Foundation upgrades, insulation, full kitchen & bath, utility connections, and Title 24 compliance. Cost depends on existing garage condition.",
    highlight: false,
  },
  {
    icon: House,
    title: "Attached ADU",
    price: "$200K – $350K+",
    desc: "Shares a wall with your home, reducing structural costs. Range depends on size (400–800 sf), foundation condition, and finish level.",
    highlight: true,
  },
  {
    icon: Building,
    title: "Detached ADU",
    price: "$275K – $450K+",
    desc: "Ground-up construction with own foundation, utilities, and full finishes. Hillside lots, poor soil, and larger units push costs higher.",
    highlight: false,
  },
];

const roiStats = [
  { value: "$2K–$3K+", label: "Monthly Rental Income" },
  { value: "$250K+", label: "Added Property Value" },
  { value: "26%", label: "Faster Home Sale" },
];

function CostSection() {
  return (
    <section id="costs" className="flex flex-col gap-12 bg-white px-20 py-20">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <span className="font-body text-[13px] font-bold tracking-[3px] text-[var(--color-orange)]">
          INVESTMENT GUIDE
        </span>
        <h2 className="font-body text-[40px] font-extrabold tracking-[-0.5px] text-[var(--color-navy)]">
          What an ADU Costs on the Peninsula
        </h2>
        <div className="h-1 w-[60px] bg-[var(--color-orange)]" />
      </div>

      {/* Cards */}
      <div className="flex gap-6">
        {costCards.map((card) => (
          <div
            key={card.title}
            className={`flex flex-1 flex-col gap-5 rounded-lg p-9 ${
              card.highlight
                ? "border-2 border-[var(--color-orange)] bg-[var(--color-navy)]"
                : "border border-[var(--color-border)] bg-[var(--color-light)]"
            }`}
          >
            <card.icon
              className="h-8 w-8 text-[var(--color-orange)]"
            />
            <h3
              className={`font-body text-xl font-bold ${
                card.highlight ? "text-white" : "text-[var(--color-navy)]"
              }`}
            >
              {card.title}
            </h3>
            <span className="font-body text-[28px] font-black text-[var(--color-orange)]">
              {card.price}
            </span>
            <p
              className={`font-body text-sm leading-[1.7] ${
                card.highlight
                  ? "text-[var(--color-text-body-dark)]"
                  : "text-[var(--color-text-body)]"
              }`}
            >
              {card.desc}
            </p>
          </div>
        ))}
      </div>

      {/* ROI Row */}
      <div className="flex rounded-lg bg-[var(--color-navy-deep)]">
        {roiStats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-1 flex-col items-center gap-2 p-8 ${
              i > 0 ? "border-l border-[var(--color-divider)]" : ""
            }`}
          >
            <span className="font-body text-[32px] font-black text-[var(--color-orange)]">
              {stat.value}
            </span>
            <span className="font-body text-sm font-medium text-[var(--color-text-body-dark)]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────────────────────── Trust Section ──────────────────────────── */
const trustPointsLeft = [
  {
    icon: Hammer,
    title: "We Do the Structural Work Ourselves",
    desc: "Foundation, framing, retaining walls — our crew is on your lot with their own tools. Not subbed out.",
  },
  {
    icon: FileText,
    title: "One Team, One Contract",
    desc: "Design-build means one company, one contract, one person to call. No juggling architects, engineers, and contractors.",
  },
  {
    icon: Mountain,
    title: "Hillside Construction Experts",
    desc: "Based in Pacifica — a city built on hills. Retaining walls, pier foundations, grading, and drainage are our Tuesday.",
  },
];

const trustPointsRight = [
  {
    icon: DollarSign,
    title: "Honest About Costs",
    desc: "We publish cost ranges. We'd rather have a real conversation about budget than win with a low-ball estimate.",
  },
  {
    icon: ShieldCheck,
    title: "Licensed & Family-Owned",
    desc: "CSLB #1041528. Pacifica-based. When we say Thursday morning, we mean it — because we're fifteen minutes away.",
  },
];

function TrustSection() {
  return (
    <section className="flex gap-[60px] bg-[var(--color-navy-deep)] px-20 py-20">
      {/* Left */}
      <div className="flex flex-1 flex-col gap-8">
        <span className="font-body text-[13px] font-bold tracking-[3px] text-[var(--color-orange)]">
          WHY CHOOSE ACI
        </span>
        <h2 className="font-body text-[36px] font-extrabold leading-[1.2] text-white">
          Peninsula Homeowners Trust Us for a Reason
        </h2>
        <div className="h-1 w-[60px] bg-[var(--color-orange)]" />
        {trustPointsLeft.map((tp) => (
          <div key={tp.title} className="flex gap-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--color-orange)]/20">
              <tp.icon className="h-[22px] w-[22px] text-[var(--color-orange)]" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-body text-[16px] font-bold text-white">
                {tp.title}
              </h3>
              <p className="font-body text-sm leading-[1.6] text-[var(--color-text-body-dark)]">
                {tp.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Right */}
      <div className="flex w-[500px] shrink-0 flex-col gap-6">
        <div className="relative h-[300px] w-full overflow-hidden rounded-lg">
          <Image
            src="https://images.unsplash.com/photo-1762407785760-3e4c22aede86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt="Construction site"
            fill
            className="object-cover"
          />
        </div>
        {trustPointsRight.map((tp) => (
          <div key={tp.title} className="flex gap-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--color-orange)]/20">
              <tp.icon className="h-[22px] w-[22px] text-[var(--color-orange)]" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-body text-[16px] font-bold text-white">
                {tp.title}
              </h3>
              <p className="font-body text-sm leading-[1.6] text-[var(--color-text-body-dark)]">
                {tp.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────────────────────── Cities Section ──────────────────────────── */
const cities = [
  { name: "Pacifica", tag: "Home Base" },
  { name: "San Francisco" },
  { name: "Daly City" },
  { name: "South SF" },
  { name: "San Bruno" },
  { name: "Millbrae" },
  { name: "Burlingame" },
  { name: "San Mateo" },
];

function CitiesSection() {
  return (
    <section
      id="service-areas"
      className="flex flex-col items-center gap-12 bg-[var(--color-light)] px-20 py-20"
    >
      <span className="font-body text-[13px] font-bold tracking-[3px] text-[var(--color-orange)]">
        SERVICE AREAS
      </span>
      <h2 className="text-center font-body text-[40px] font-extrabold tracking-[-0.5px] text-[var(--color-navy)]">
        Proudly Serving the San Francisco Peninsula
      </h2>
      <div className="h-1 w-[60px] bg-[var(--color-orange)]" />

      <div className="flex flex-wrap justify-center gap-5">
        {cities.map((city) => (
          <div
            key={city.name}
            className="flex w-[140px] flex-col items-center gap-2.5 rounded-lg border border-[var(--color-border)] bg-white px-3 py-6"
          >
            <MapPin className="h-6 w-6 text-[var(--color-orange)]" />
            <span className="text-center font-body text-sm font-bold text-[var(--color-navy)]">
              {city.name}
            </span>
            {city.tag && (
              <span className="font-body text-[11px] font-semibold text-[var(--color-orange)]">
                {city.tag}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────────────────────── Final CTA ──────────────────────────── */
function FinalCTASection() {
  return (
    <section
      id="consultation"
      className="flex gap-[60px] bg-[var(--color-navy)] px-20 py-20"
    >
      {/* Left */}
      <div className="flex flex-1 flex-col justify-center gap-6">
        <span className="font-body text-[13px] font-bold tracking-[3px] text-[var(--color-orange)]">
          GET STARTED
        </span>
        <h2 className="font-body text-[36px] font-extrabold leading-[1.2] text-white">
          Ready to Find Out What&apos;s Possible on Your Property?
        </h2>
        <p className="font-body text-[16px] leading-[1.7] text-[var(--color-text-body-dark)]">
          Call (650) 224-3052 or schedule a free consultation. We&apos;ll visit
          your site, assess feasibility, and give you a realistic picture of
          scope, timeline, and cost. No pressure, no obligation.
        </p>
        <div className="flex items-center gap-3">
          <Phone className="h-5 w-5 text-[var(--color-orange)]" />
          <span className="font-body text-2xl font-extrabold text-white">
            (650) 224-3052
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-body text-sm text-[var(--color-text-body)]">
            188 Clarendon Rd., Pacifica, CA 94044
          </span>
          <span className="font-body text-sm text-[var(--color-text-body)]">
            ed@aci.build
          </span>
          <span className="font-body text-sm font-semibold text-[var(--color-orange)]">
            CSLB License #1041528
          </span>
        </div>
      </div>

      {/* Form */}
      <div className="flex w-[420px] shrink-0 flex-col gap-5 rounded-lg bg-[var(--color-navy-deep)] p-9">
        <h3 className="font-body text-[22px] font-extrabold leading-[1.3] tracking-[1px] text-white">
          SCHEDULE YOUR
          <br />
          FREE CONSULTATION
        </h3>
        <input
          type="text"
          placeholder="Full Name"
          className="h-12 w-full rounded bg-white/[0.06] px-4 font-body text-sm text-[var(--color-text-body)] placeholder:text-[var(--color-text-body)] focus:outline-none"
        />
        <input
          type="tel"
          placeholder="Phone Number"
          className="h-12 w-full rounded bg-white/[0.06] px-4 font-body text-sm text-[var(--color-text-body)] placeholder:text-[var(--color-text-body)] focus:outline-none"
        />
        <input
          type="text"
          placeholder="Property Address"
          className="h-12 w-full rounded bg-white/[0.06] px-4 font-body text-sm text-[var(--color-text-body)] placeholder:text-[var(--color-text-body)] focus:outline-none"
        />
        <textarea
          placeholder="Tell us about your project..."
          className="h-[100px] w-full resize-none rounded bg-white/[0.06] px-4 py-4 font-body text-sm text-[var(--color-text-body)] placeholder:text-[var(--color-text-body)] focus:outline-none"
        />
        <button
          type="button"
          className="flex h-[52px] w-full items-center justify-center rounded bg-[var(--color-orange)] font-body text-sm font-bold tracking-[1px] text-white hover:opacity-90"
        >
          REQUEST FREE CONSULTATION
        </button>
      </div>
    </section>
  );
}

/* ──────────────────────────── Footer ──────────────────────────── */
const footerCols = [
  {
    title: "SERVICES",
    links: ["Detached ADU", "Attached ADU", "Garage Conversion", "Room Additions"],
  },
  {
    title: "RESOURCES",
    links: ["ADU Cost Guide", "CA ADU Laws", "ADU Types Comparison", "Our Process"],
  },
  {
    title: "CONTACT",
    links: [
      "(650) 224-3052",
      "ed@aci.build",
      "188 Clarendon Rd.\nPacifica, CA 94044",
    ],
  },
];

function Footer() {
  return (
    <footer className="flex flex-col gap-10 bg-[var(--color-navy-dark)] px-20 pb-8 pt-[60px]">
      {/* Top */}
      <div className="flex gap-[60px]">
        {/* Brand */}
        <div className="flex w-80 flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded bg-[var(--color-navy)]">
              <span className="font-body text-sm font-black text-[var(--color-orange)]">
                ACI
              </span>
            </div>
            <span className="font-body text-sm font-extrabold tracking-[2px] text-white">
              ARREGLO CONSTRUCTION
            </span>
          </div>
          <p className="font-body text-[13px] leading-[1.6] text-[var(--color-text-body)]">
            General Contractor — Pacifica, CA
            <br />
            Design-build ADU construction for the San Francisco Peninsula.
          </p>
        </div>

        {/* Columns */}
        {footerCols.map((col) => (
          <div key={col.title} className="flex flex-1 flex-col gap-4">
            <span className="font-body text-xs font-bold tracking-[2px] text-[var(--color-orange)]">
              {col.title}
            </span>
            {col.links.map((link) => (
              <a
                key={link}
                href="#"
                className="whitespace-pre-line font-body text-[13px] text-[var(--color-text-body-dark)] hover:text-white"
              >
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="h-px w-full bg-[var(--color-navy-card)]" />

      {/* Bottom */}
      <div className="flex items-center justify-between">
        <span className="font-body text-xs text-[var(--color-text-muted)]">
          © 2025 Arreglo Construction Inc. All rights reserved.
        </span>
        <span className="font-body text-xs text-[var(--color-text-muted)]">
          CSLB License #1041528 — General Building, Class B
        </span>
      </div>
    </footer>
  );
}

/* ──────────────────────────── Page ──────────────────────────── */
export default function Home() {
  return (
    <main className="mx-auto max-w-[1440px]">
      <TopBar />
      <Header />
      <HeroSection />
      <IntroSection />
      <ADUTypesSection />
      <ProcessSection />
      <CostSection />
      <TrustSection />
      <CitiesSection />
      <FinalCTASection />
      <Footer />
    </main>
  );
}
