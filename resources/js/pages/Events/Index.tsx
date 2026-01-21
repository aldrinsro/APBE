import AppLayout from '../../Layouts/AppLayout';

export default function Index() {
    return (
        <AppLayout title="Événements">
            <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center py-32 bg-white rounded-[3rem] border-4 border-dashed border-gray-50 shadow-inner">
                    <div className="text-6xl mb-8">🗓️</div>
                    <h1 className="text-4xl font-extrabold text-primary mb-4">Événements à venir</h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        Nous préparons actuellement notre calendrier d'événements pour 2026.
                        Revenez bientôt pour ne rien manquer !
                    </p>
                </div>
            </div>
        </AppLayout>
    );
}
