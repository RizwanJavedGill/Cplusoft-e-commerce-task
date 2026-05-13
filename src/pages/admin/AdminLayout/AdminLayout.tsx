import { NavLink, Outlet } from 'react-router-dom';

// ── Sidebar nav link ──────────────────────────────────────────────────────────

interface SideNavLinkProps {
  to: string;
  end?: boolean;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const SideNavLink = ({ to, end, icon, children }: SideNavLinkProps) => (
  <NavLink
    to={to}
    end={end}
    className={({ isActive }) =>
      `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
        isActive
          ? 'bg-gradient-brand text-white shadow-md shadow-violet-500/20'
          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100/60 dark:hover:bg-white/5 hover:text-violet-700 dark:hover:text-violet-300'
      }`
    }
  >
    {icon}
    {children}
  </NavLink>
);

// ── Layout ────────────────────────────────────────────────────────────────────

export const AdminLayout = () => (
  <div className="flex min-h-[calc(100vh-4rem)]">

    {/* Sidebar */}
    <aside
      aria-label="Admin navigation"
      className="hidden w-56 shrink-0 border-r border-white/40 dark:border-violet-500/10 glass lg:block"
    >
      <div className="sticky top-16 p-4">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
          Catalog
        </p>
        <nav aria-label="Admin catalog">
          <ul role="list" className="space-y-1">
            <li>
              <SideNavLink
                to="/admin"
                end
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                }
              >
                Products
              </SideNavLink>
            </li>
            <li>
              <SideNavLink
                to="/admin/products/new"
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                }
              >
                Add Product
              </SideNavLink>
            </li>
          </ul>
        </nav>
      </div>
    </aside>

    {/* Main content */}
    <main id="main-content" className="flex-1 overflow-auto p-6 lg:p-8 animate-page">
      <Outlet />
    </main>

  </div>
);
