import '../styles/globals.css';
import { Footer } from '../components/footer';
import { Header } from '../components/header';
import { StickyButtons } from '../components/sticky-buttons';

export const metadata = {
    title: {
        template: '%s | دليل خدمات التنظيف بالرياض',
        default: 'خدمات التنظيف في الرياض - دليل شامل'
    },
    description: 'دليل معلوماتي شامل عن خدمات التنظيف المتنوعة في مدينة الرياض. تعرف على أنواع خدمات التنظيف المختلفة للمنازل والفلل والمباني.',
    openGraph: {
        title: 'خدمات التنظيف في الرياض - دليل شامل',
        description: 'دليل معلوماتي شامل عن خدمات التنظيف المتنوعة في مدينة الرياض',
        locale: 'ar_SA',
        type: 'website'
    }
};

export default function RootLayout({ children }) {
    return (
        <html lang="ar" dir="rtl">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body className="antialiased text-white bg-blue-900">
                <div className="flex flex-col min-h-screen px-6 bg-noise sm:px-12">
                    <div className="flex flex-col w-full max-w-5xl mx-auto grow">
                        <Header />
                        <main className="grow">{children}</main>
                        <Footer />
                    </div>
                </div>
                <StickyButtons />
            </body>
        </html>
    );
}
