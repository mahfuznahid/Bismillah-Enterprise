import { shopPhone } from "../data/products";

function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-2xl font-bold text-white">
              Bismillah Enterprise
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">
              Quality automotive products and trusted service for everyday
              drivers, workshops, and businesses across Bangladesh.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href="#home" className="transition hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#products" className="transition hover:text-white">
                  Products
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${shopPhone}`}
                  className="transition hover:text-white"
                >
                  Phone: {shopPhone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-700 pt-6 text-center text-sm text-slate-400">
          © 2026 Bismillah Enterprise. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
