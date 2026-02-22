export default function IntroSection() {
  return (
    <section className="flex w-full gap-[60px] p-[80px]">
      {/* Left Content */}
      <div className="flex flex-1 flex-col gap-6">
        <span className="font-body text-[13px] font-bold tracking-[3px] text-[var(--color-orange)]">
          WHY BUILD AN ADU?
        </span>

        <h2 className="font-body text-[36px] font-extrabold leading-[1.2] text-[var(--color-navy)]">
          Your Peninsula property can do more for you
        </h2>

        <div className="h-1 w-[60px] bg-[var(--color-orange)]" />

        <p className="font-body text-[16px] leading-[1.7] text-[var(--color-slate)]">
          Your home on the Peninsula is probably worth over a million dollars.
          California law says you can add a fully permitted, rentable dwelling
          unit — one that generates $2,000 to $3,000+ per month in rental income
          and increases your property value.
        </p>

        <p className="font-body text-[16px] leading-[1.7] text-[var(--color-slate)]">
          ACI is a general contractor based in Pacifica that builds ADUs from
          the ground up — foundation, framing, retaining walls, utility
          connections, structural engineering. We handle design, permitting, and
          construction under one contract.
        </p>

        <span className="font-body text-[18px] font-bold text-[var(--color-navy)]">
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

        <p className="font-body text-[14px] leading-[1.5] text-[var(--color-slate-muted)]">
          We&apos;ll assess your lot and give you a realistic scope, timeline,
          and cost estimate.
        </p>

        <input
          type="text"
          placeholder="Full Name"
          className="h-12 w-full rounded bg-white/[0.06] px-4 font-body text-[14px] text-[var(--color-slate-light)] placeholder:text-[var(--color-slate-light)] focus:outline-none"
        />

        <input
          type="tel"
          placeholder="Phone Number"
          className="h-12 w-full rounded bg-white/[0.06] px-4 font-body text-[14px] text-[var(--color-slate-light)] placeholder:text-[var(--color-slate-light)] focus:outline-none"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="h-12 w-full rounded bg-white/[0.06] px-4 font-body text-[14px] text-[var(--color-slate-light)] placeholder:text-[var(--color-slate-light)] focus:outline-none"
        />

        <input
          type="text"
          placeholder="Property Address"
          className="h-12 w-full rounded bg-white/[0.06] px-4 font-body text-[14px] text-[var(--color-slate-light)] placeholder:text-[var(--color-slate-light)] focus:outline-none"
        />

        <button
          type="button"
          className="flex h-[52px] w-full items-center justify-center rounded bg-[var(--color-orange)] font-body text-[14px] font-bold tracking-[1px] text-white hover:opacity-90"
        >
          SCHEDULE MY FREE CONSULTATION
        </button>
      </div>
    </section>
  );
}
