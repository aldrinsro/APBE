export default function NavbarSearch() {
    return (
        <div className="flex items-center ml-2 md:ml-6 mr-2 md:mr-4 flex-1 max-w-xs">
            <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-4 w-4 md:h-5 md:w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <input
                    type="text"
                    className="block w-full pl-9 md:pl-10 pr-3 py-1.5 md:py-2 border border-gray-200 rounded-full leading-5 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary text-xs md:text-sm transition duration-150 ease-in-out"
                    placeholder="Rechercher..."
                />
            </div>
        </div>
    );
}
