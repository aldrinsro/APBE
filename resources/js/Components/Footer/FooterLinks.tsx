import { Link } from '@inertiajs/react';

interface FooterLink {
    text: string;
    href: string;
}

interface Props {
    title: string;
    links: FooterLink[];
}

export default function FooterLinks({ title, links }: Props) {
    return (
        <div>
            <h4 className="text-lg font-bold mb-6 text-white">{title}</h4>
            <ul className="space-y-3">
                {links.map((link) => (
                    <li key={link.text}>
                        <a
                            href={link.href}
                            className="text-gray-300 hover:text-secondary transition-colors flex items-center group"
                        >
                            <span className="mr-2 group-hover:translate-x-1 transition-transform">→</span>
                            {link.text}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
