import { Link } from 'react-router-dom';
import { useFooter } from './useFooter.tsx';

export const Footer = () => {
  const { year, links, socials, paymentBrands } = useFooter();

  return (
    <footer className="relative mt-16">
      {/* Top fade separator */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/30 dark:via-violet-500/20 to-transparent" />

      <div className="glass border-t border-white/30 dark:border-violet-500/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">

          {/* Top section */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">

            {/* Brand column */}
            <div className="lg:col-span-2">
              <Link to="/" className="inline-flex items-center gap-2.5 mb-4" aria-label="ShopMini home">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl select-none overflow-hidden bg-gradient-brand-full"
                  aria-hidden="true"
                >
                  <span className="text-white font-bold text-sm">S</span>
                </div>
                <span className="text-xl font-extrabold text-gradient">ShopMini</span>
              </Link>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs">
                Your one-stop destination for curated products across fashion, tech, lifestyle and more.
              </p>

              {/* Social icons */}
              <div className="mt-6 flex items-center gap-2">
                {socials.map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-xl glass border border-white/50 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-300 hover:border-violet-300/60 dark:hover:border-violet-500/30 transition-all hover:scale-110 active:scale-95"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            <div className="grid grid-cols-3 gap-8 lg:col-span-3">
              {Object.entries(links).map(([heading, items]) => (
                <div key={heading}>
                  <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-900 dark:text-gray-100">
                    {heading}
                  </h3>
                  <ul className="space-y-2.5">
                    {items.map(({ label, to }) => (
                      <li key={label}>
                        <Link
                          to={to}
                          className="text-sm text-gray-500 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-300 transition-colors"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="my-8 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700/60 to-transparent" />

          {/* Bottom bar */}
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-gray-400 dark:text-gray-500">
              © {year} ShopMini. All rights reserved.
            </p>

            {/* Payment badges */}
            <div className="flex items-center gap-2">
              {paymentBrands.map((brand) => (
                <span
                  key={brand}
                  className="rounded-md glass border border-white/50 dark:border-white/10 px-2.5 py-1 text-[10px] font-semibold text-gray-500 dark:text-gray-400 tracking-wide"
                >
                  {brand}
                </span>
              ))}
            </div>

            <p className="text-xs text-gray-400 dark:text-gray-500">
              Built with ❤️ using React + Tailwind
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
