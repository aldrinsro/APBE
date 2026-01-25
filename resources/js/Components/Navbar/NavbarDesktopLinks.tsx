import { Link } from '@inertiajs/react';

interface NavLink {
    name: string;
    href: string;
}

interface Props {
    links: NavLink[];
}

export default function NavbarDesktopLinks({ links }: Props) {
    return (
        <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
                <Link
                    key={link.name}
                    href={link.href}
                    className="text-gray-600 hover:text-primary font-medium transition-colors duration-200 relative group"
                >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-200 group-hover:w-full"></span>
                </Link>
            ))}
            <Link
                href={route('events.index')}
                className="hidden md:inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-bold rounded-full text-primary bg-secondary hover:bg-white hover:text-primary transition-all duration-300 shadow-lg shadow-black/20 hover:shadow-xl hover:-translate-y-0.5"
            >
                Participer
            </Link>
        </div>
    );
}
