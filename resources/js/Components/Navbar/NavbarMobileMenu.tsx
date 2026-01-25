import { Link } from '@inertiajs/react';

interface NavLink {
    name: string;
    href: string;
}

interface Props {
    isOpen: boolean;
    links: NavLink[];
    setIsOpen: (isOpen: boolean) => void;
}

export default function NavbarMobileMenu({ isOpen, links, setIsOpen }: Props) {
    return (
        <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-white border-b border-gray-100 animate-in slide-in-from-top duration-300`}>
            <div className="px-4 pt-2 pb-6 space-y-1">
                {links.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="block px-3 py-4 text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-50 rounded-lg"
                        onClick={() => setIsOpen(false)}
                    >
                        {link.name}
                    </Link>
                ))}
                <div className="pt-4">
                    <Link
                        href={route('events.index')}
                        className="block w-full text-center bg-secondary text-primary px-6 py-4 rounded-xl font-bold shadow-lg shadow-black/10"
                        onClick={() => setIsOpen(false)}
                    >
                        Participer
                    </Link>
                </div>
            </div>
        </div>
    );
}
