import { shopPhone } from "../data/products";

function Hero() {
  return (
    <section id="home" className="bg-slate-100 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Trusted automotive parts
            </span>

            <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Quality Automotive Products You Can Trust
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              Bismillah Enterprise supplies dependable tyres, batteries, engine
              oils, spare parts, and accessories for drivers who value
              performance, safety, and value.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={`tel:${shopPhone}`}
                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-700"
              >
                Call Now
              </a>
              <div className="text-sm font-medium text-slate-500">
                Hotline:{" "}
                <a
                  href={`tel:${shopPhone}`}
                  className="text-slate-900 underline-offset-2 hover:underline"
                >
                  {shopPhone}
                </a>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-4xl bg-slate-900 p-5 shadow-2xl shadow-slate-300/50 sm:p-7">
              <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-400">
                <span>Auto parts</span>
                <span>Since 2012</span>
              </div>

              <div className="mt-6 rounded-3xl bg-white/5 p-5">
                <div className="relative mx-auto flex h-48 w-48 items-center justify-center rounded-full border-18 border-slate-700 bg-slate-800">
                  <div className="h-16 w-16 rounded-full border-12 border-slate-500 bg-slate-700" />
                  <div className="absolute inset-3 rounded-full border border-dashed border-slate-500" />
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Battery
                  </p>
                  <p className="mt-2 text-2xl font-bold text-white">12V</p>
                  <p className="mt-1 text-sm text-slate-300">Reliable starts</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Engine oil
                  </p>
                  <p className="mt-2 text-2xl font-bold text-white">5W-30</p>
                  <p className="mt-1 text-sm text-slate-300">
                    Smooth performance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
