const features = [
  {
    icon: "✓",
    title: "Quality Products",
    description:
      "We stock dependable auto essentials built for everyday performance and long-term value.",
  },
  {
    icon: "★",
    title: "Trusted Brands",
    description:
      "Our product range includes reputable brands trusted by drivers and workshops alike.",
  },
  {
    icon: "৳",
    title: "Competitive Prices",
    description:
      "We aim to keep pricing fair and practical for both individual buyers and businesses.",
  },
  {
    icon: "☎",
    title: "Customer Support",
    description:
      "Our team helps you choose the right products and answers your buying questions quickly.",
  },
];

function WhyChooseUs() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">
            Why choose us
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Smart automotive solutions for every driver
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-xl font-bold text-white">
                {feature.icon}
              </div>
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
