const stats = [
  { value: "12M+", label: "Ideas tracked" },
  { value: "99%", label: "Positive feedback" },
  { value: "1k+", label: "Community members" },
];

export function StatsSection() {
  return (
    <section
      id="community"
      className="scroll-mt-24 bg-brand-surface py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_1.4fr] lg:gap-14 lg:px-8">
        <h2 className="max-w-md text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl">
          Enormous <span className="text-brand-primary-strong">love</span> from
          brainstormers all over the world
        </h2>

        <div className="grid grid-cols-3 gap-4 sm:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-l border-brand-primary-strong/10 pl-4 first:border-l-0 first:pl-0 sm:pl-8"
            >
              <p className="text-3xl font-bold tracking-tight text-brand-primary-strong sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-medium leading-5 text-brand-ink/60 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
