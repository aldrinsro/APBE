import { Link } from '@inertiajs/react';

interface NavLinksProps {
  onSelect?: () => void;
  className?: string;
}

const NavLinks: React.FC<NavLinksProps> = ({ onSelect, className = '' }) => {
  const links = [
    { path: '/', label: 'Accueil' },
    { path: '/forums', label: 'Nos Forums' },
    { path: '/evenements', label: 'Événements' },
    { path: '/articles', label: 'Articles' },
    { path: '/emplois', label: "Offres d'Emploi" },
  ];

  return (
    <nav className={`flex flex-col md:flex-row md:items-center md:space-x-6 ${className}`}>
      {links.map((link) => (
        <Link
          key={link.path}
          href={link.path}
          onClick={onSelect}
          className="px-3 py-2 text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
};

export default NavLinks;
