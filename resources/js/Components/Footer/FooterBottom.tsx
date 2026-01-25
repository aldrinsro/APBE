export default function FooterBottom() {
    return (
        <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-gray-400 text-sm">
                    © {new Date().getFullYear()} APBE. Tous droits réservés.
                </p>
                <p className="text-gray-400 text-sm">
                    Designed with <span className="text-red-500">❤</span> for professionals
                </p>
            </div>
        </div>
    );
}
