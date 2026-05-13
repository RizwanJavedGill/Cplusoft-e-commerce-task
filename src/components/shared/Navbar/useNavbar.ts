import { useLocation } from 'react-router-dom';
import { useCartStore } from '@store';
import { useTheme } from '@context';

export const useNavbar = () => {
  const totalItems = useCartStore((s) => s.totalItems)();
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');
  const { theme, toggleTheme } = useTheme();

  const cartLabel = `Shopping cart, ${totalItems} item${totalItems !== 1 ? 's' : ''}`;
  const themeLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  const isDark = theme === 'dark';

  return { totalItems, isAdmin, isDark, toggleTheme, cartLabel, themeLabel };
};
