import { Link } from '@inertiajs/react';

export default function NavbarLogo() {
    return (
        <div className="flex-shrink-0 flex items-center">
            <Link href={route('home')} className="flex items-center space-x-2">
                <img
                    src="/images/logo.png"
                    alt="Logo APBE"
                    className="h-12 w-auto object-contain"
                />
                <span className="text-2xl font-bold text-primary tracking-tight">APBE</span>
            </Link>
        </div>
    );
}
