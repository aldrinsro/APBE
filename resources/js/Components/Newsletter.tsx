import { useState, FormEvent } from 'react';

export default function Newsletter() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setStatus('error');
            setMessage('Veuillez entrer une adresse email valide');
            return;
        }

        setStatus('loading');

        try {
            // TODO: Replace with actual API call
            // const response = await fetch('/api/newsletter/subscribe', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify({ email })
            // });

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            console.log('Newsletter subscription:', email);

            setStatus('success');
            setMessage('Merci ! Vous êtes maintenant abonné à notre newsletter.');
            setEmail('');

            // Reset after 3 seconds
            setTimeout(() => {
                setStatus('idle');
                setMessage('');
            }, 3000);
        } catch (error) {
            setStatus('error');
            setMessage('Une erreur est survenue. Veuillez réessayer.');
        }
    };

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-gradient-to-br from-secondary/30 to-amber-300/30 rounded-full blur-3xl opacity-20" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-br from-primary/30 to-slate-400/30 rounded-full blur-3xl opacity-20" />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="bg-gradient-to-br from-primary via-primary to-slate-800 rounded-[3rem] p-12 md:p-16 shadow-2xl text-center text-white relative overflow-hidden">
                    {/* Glass Effect Overlay */}
                    <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />

                    {/* Decorative Elements */}
                    <div className="absolute top-10 right-10 w-32 h-32 bg-secondary/20 rounded-full blur-2xl" />
                    <div className="absolute bottom-10 left-10 w-40 h-40 bg-secondary/20 rounded-full blur-2xl" />

                    <div className="relative z-10">
                        {/* Icon */}
                        <div className="flex justify-center mb-6">
                            <div className="w-20 h-20 bg-secondary rounded-2xl flex items-center justify-center shadow-xl">
                                <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                        </div>

                        {/* Title */}
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                            Restez informé
                        </h2>

                        {/* Description */}
                        <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
                            Recevez les dernières actualités sur nos événements et nos articles exclusifs directement dans votre boîte mail.
                        </p>

                        {/* Newsletter Form */}
                        <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="votre.email@exemple.com"
                                    disabled={status === 'loading'}
                                    className="flex-1 px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-md border-2 border-white/20 text-white placeholder-gray-300 focus:outline-none focus:border-secondary focus:bg-white/20 transition-all disabled:opacity-50 text-lg"
                                    required
                                />
                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="px-8 py-4 bg-secondary text-primary rounded-2xl font-bold text-lg hover:bg-white hover:text-primary transition-all duration-300 shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap transform hover:-translate-y-1"
                                >
                                    {status === 'loading' ? (
                                        <span className="flex items-center justify-center">
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Envoi...
                                        </span>
                                    ) : (
                                        "S'abonner"
                                    )}
                                </button>
                            </div>

                            {/* Status Messages */}
                            {message && (
                                <div className={`mt-6 p-4 rounded-xl backdrop-blur-md ${status === 'success'
                                    ? 'bg-green-500/20 border border-green-400/30 text-green-100'
                                    : 'bg-red-500/20 border border-red-400/30 text-red-100'
                                    }`}>
                                    <div className="flex items-center justify-center">
                                        {status === 'success' ? (
                                            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                        ) : (
                                            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                            </svg>
                                        )}
                                        <span className="font-medium">{message}</span>
                                    </div>
                                </div>
                            )}
                        </form>

                        {/* Privacy Notice */}
                        <p className="text-sm text-gray-300 mt-8">
                            🔒 Nous respectons votre vie privée. Vos données ne seront jamais partagées.
                        </p>

                        {/* Benefits */}
                        <div className="grid sm:grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10">
                            <div className="flex flex-col items-center">
                                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-3">
                                    <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <h4 className="font-bold mb-1">Événements exclusifs</h4>
                                <p className="text-sm text-gray-300">Accès prioritaire</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-3">
                                    <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <h4 className="font-bold mb-1">Articles premium</h4>
                                <p className="text-sm text-gray-300">Contenu expert</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-3">
                                    <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <h4 className="font-bold mb-1">Insights hebdo</h4>
                                <p className="text-sm text-gray-300">Tendances & analyses</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
