import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import NavBrand from './NavBrand';
import NavLinks from './NavLinks';

const AppNavbar: React.FC = () => {
  const [showMenu, setShowMenu] = useState(false);

  // Fermer le menu lorsqu'on change de route
  useEffect(() => {
    const handleNavigate = () => setShowMenu(false);
    router.on('navigate', handleNavigate);
    return () => (router as any).off('navigate', handleNavigate);
  }, []);

  // Empêcher le scroll du body quand le menu est ouvert
  useEffect(() => {
    if (showMenu) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showMenu]);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-800 shadow-md"
      role="navigation"
      aria-label="Navigation principale"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <NavBrand />

          {/* Menu desktop */}
          <div className="hidden md:block">
            <NavLinks />
          </div>

          {/* Bouton hamburger mobile */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-controls="mobile-menu"
            aria-expanded={showMenu}
            aria-label="Basculer le menu"
            onClick={() => setShowMenu((v) => !v)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {showMenu ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Overlay */}
      {showMenu && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setShowMenu(false)}
          aria-hidden="true"
        />
      )}

      {/* Menu mobile (Offcanvas) */}
      <div
        id="mobile-menu"
        className={`fixed top-0 right-0 bottom-0 w-64 bg-white dark:bg-gray-800 shadow-xl z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          showMenu ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-labelledby="mobile-menu-label"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
            <h2 id="mobile-menu-label" className="text-lg font-semibold text-gray-900 dark:text-white">
              Menu
            </h2>
            <button
              type="button"
              className="p-2 rounded-md text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onClick={() => setShowMenu(false)}
              aria-label="Fermer le menu"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4">
            <NavLinks onSelect={() => setShowMenu(false)} />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AppNavbar;
