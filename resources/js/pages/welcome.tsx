import AppLayout from '@/Layouts/AppLayout';
import Hero from '@/Components/Home/Hero';
import Features from '@/Components/Home/Features';
import UpcomingEvents from '@/Components/Home/UpcomingEvents';
import RecentArticles from '@/Components/Home/RecentArticles';
import Team from '@/Components/Home/Team';
import Partners from '@/Components/Home/Partners';
import ScrollReveal from '@/Components/Common/ScrollReveal';

interface Article {
    id: number;
    titre: string;
    contenu: string;
    media: string;
    media_url: string;
    media_type: string;
    date_publication: string;
    category?: {
        id: number;
        nom: string;
    };
}

interface Props {
    recentArticles: Article[];
}

export default function Welcome({ recentArticles = [] }: Props) {
    return (
        <AppLayout title="APBE - Plateforme Professionnelle d'Événements & Publications">
            {/* Hero Section - Professional Events & Networking */}
            <Hero />

            {/* Upcoming Events Section */}
            <ScrollReveal direction="up" delay={0.2}>
                <UpcomingEvents />
            </ScrollReveal>

            {/* Recent Articles Section */}
            <ScrollReveal direction="up" delay={0.3}>
                <RecentArticles articles={recentArticles} />
            </ScrollReveal>

            {/* About & Values Section */}
            <ScrollReveal direction="up" delay={0.4}>
                <Features />
            </ScrollReveal>

            {/* Team Section */}
            <ScrollReveal direction="up" delay={0.5}>
                <Team />
            </ScrollReveal>

            {/* Partners Section */}
            <ScrollReveal direction="up" delay={0.6}>
                <Partners />
            </ScrollReveal>
        </AppLayout>
    );
}



