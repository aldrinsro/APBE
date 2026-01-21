import { ReactNode } from 'react';
import Navbar from '../Components/Navbar';
import { Head } from '@inertiajs/react';

interface Props {
    children: ReactNode;
    title?: string;
}

export default function AppLayout({ children, title }: Props) {
    return (
        <div className="min-h-screen bg-surface">
            <Head title={title} />

            <Navbar />

            <main className="animate-in fade-in duration-700">
                {children}
            </main>

            <footer className="bg-primary text-white py-12 mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
                    <p>© {new Date().getFullYear()} APBE. Tous droits réservés.</p>
                </div>
            </footer>
        </div>
    );
}
