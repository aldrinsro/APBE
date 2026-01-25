import { useState } from 'react';
import NavbarLogo from './NavbarLogo';
import NavbarDesktopLinks from './NavbarDesktopLinks';
import NavbarMobileToggle from './NavbarMobileToggle';
import NavbarMobileMenu from './NavbarMobileMenu';
import NavbarSearch from './NavbarSearch';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Accueil', href: route('home') },
        { name: 'Articles', href: route('blog.index') },
        //@ts-ignore
        { name: 'Événements', href: route('events.index') },
        //@ts-ignore
        { name: 'À propos', href: route('about') },
        //@ts-ignore
        { name: 'Contact', href: route('contact') },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center flex-1">
                        <NavbarLogo />
                        <NavbarSearch />
                    </div>
                    <NavbarDesktopLinks links={navLinks} />
                    <NavbarMobileToggle isOpen={isOpen} setIsOpen={setIsOpen} />
                </div>
            </div>

            <NavbarMobileMenu isOpen={isOpen} links={navLinks} setIsOpen={setIsOpen} />
        </nav>
    );
}
