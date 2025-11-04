import { PropsWithChildren } from 'react';
import AppNavbar from './Navbar/AppNavbar';


const MainLayout: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col">
      <AppNavbar />
      <main className="pt-16 flex-grow">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
