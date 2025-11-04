import { Link } from '@inertiajs/react';
import { useState } from 'react';

const NavBrand: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <Link href="/" className="flex items-center space-x-2">
      {!imageError ? (
        <img
          src="/src/assets/images/logo-apbe.png"
          alt="APBE Logo"
          className="h-10"
          onError={() => setImageError(true)}
        />
      ) : (
        <span className="text-xl font-bold text-gray-900 dark:text-white">APBE</span>
      )}
    </Link>
  );
};

export default NavBrand;
