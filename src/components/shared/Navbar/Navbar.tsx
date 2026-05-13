import { Link, NavLink } from 'react-router-dom';
import { useNavbar } from './useNavbar';

export const Navbar = () => {
  const { totalItems, isAdmin, isDark, toggleTheme, cartLabel, themeLabel } = useNavbar();

  return (
    <>
      {/* Skip to main content — accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 z-[100] rounded-lg bg-gradient-brand px-4 py-2 text-sm font-semibold text-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-50 glass border-b border-white/30 dark:border-violet-500/10 shadow-lg shadow-black/5 transition-all">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 focus-visible:rounded-md" aria-label="ShopMini home">
            <div
              className="relative flex h-9 w-9 items-center justify-center rounded-xl select-none overflow-hidden bg-gradient-brand"
              aria-hidden="true"
            >
              <span className="text-white font-bold text-sm z-10">S</span>
              <div className="absolute inset-0 bg-white/10 rounded-xl" />
            </div>
            <span className="text-lg font-extrabold text-gradient tracking-tight">ShopMini</span>
          </Link>

          {/* Main nav */}
          <nav aria-label="Main navigation">
            <ul role="list" className="flex items-center gap-1">
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                      isActive && !isAdmin
                        ? 'bg-violet-500/10 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100/70 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-gray-100'
                    }`
                  }
                >
                  Storefront
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/admin"
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-violet-500/10 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100/70 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-gray-100'
                    }`
                  }
                >
                  Admin
                </NavLink>
              </li>

              {/* Dark-mode toggle */}
              <li>
                <button
                  onClick={toggleTheme}
                  aria-label={themeLabel}
                  title={themeLabel}
                  className="ml-1 rounded-lg p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100/70 dark:hover:bg-white/5 hover:text-violet-600 dark:hover:text-violet-300 transition-all"
                >
                  {isDark ? (
                    /* Sun */
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                    </svg>
                  ) : (
                    /* Moon */
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  )}
                </button>
              </li>

              {/* Cart */}
              <li>
                <Link
                  to="/cart"
                  className="relative ml-1 flex rounded-lg p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100/70 dark:hover:bg-white/5 hover:text-violet-600 dark:hover:text-violet-300 transition-all"
                  aria-label={cartLabel}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  {totalItems > 0 && (
                    <span
                      key={totalItems}
                      aria-hidden="true"
                      className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-brand text-xs font-bold text-white animate-bounce-badge"
                    >
                      {totalItems > 99 ? '99+' : totalItems}
                    </span>
                  )}
                </Link>
              </li>
            </ul>
          </nav>

        </div>
      </header>
    </>
  );
};
