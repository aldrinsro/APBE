import FooterAbout from './FooterAbout';
import FooterLinks from './FooterLinks';
import FooterContact from './FooterContact';
import FooterBottom from './FooterBottom';

export default function Footer() {
    const navLinks = [
        //@ts-ignore
        { text: 'Accueil', href: route('home') },
        //@ts-ignore
        { text: 'Événements', href: route('events.index') },
        //@ts-ignore
        { text: 'Articles / Blog', href: route('blog.index') },
        //@ts-ignore
        { text: 'À propos', href: route('about') },
        //@ts-ignore
        { text: 'Contact', href: route('contact') },
    ];

    const legalLinks = [
        { text: 'Politique de confidentialité', href: '/privacy' },
        { text: "Conditions d'utilisation", href: '/terms' },
        { text: 'Mentions légales', href: '/legal' },
        { text: 'Politique de cookies', href: '/cookies' },
    ];

    return (
        <footer className="bg-gradient-to-b from-primary to-gray-900 text-white pt-20 pb-8 mt-20">
            <div className="w-full px-6 md:px-12 lg:px-24">
                {/* Main Footer Content */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Column 1: About & Social */}
                    <FooterAbout />

                    {/* Column 2: Quick Links */}
                    <FooterLinks title="Navigation" links={navLinks} />

                    {/* Column 3: Legal */}
                    <FooterLinks title="Informations légales" links={legalLinks} />

                    {/* Column 4: Contact */}
                    <FooterContact />
                </div>

                {/* Bottom Bar */}
                <FooterBottom />
            </div>
        </footer>
    );
}
