import { ReactNode } from 'react';
import Navbar from '@/Components/Navbar/Navbar';
import { Head } from '@inertiajs/react';
import Footer from '@/Components/Footer/Footer';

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

            <Footer />
        </div>
    );
}
