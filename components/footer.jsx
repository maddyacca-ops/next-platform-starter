import Link from 'next/link';

const services = [
    { name: 'تنظيف منازل', href: '/khadamat/tanzeef-manazil' },
    { name: 'تنظيف فلل', href: '/khadamat/tanzeef-felal' },
    { name: 'تنظيف شقق', href: '/khadamat/tanzeef-sheqaq' },
    { name: 'تنظيف خزانات', href: '/khadamat/tanzeef-khazanat' },
    { name: 'تنظيف مكيفات', href: '/khadamat/tanzeef-mokayfat' }
];

export function Footer() {
    return (
        <footer className="pt-16 pb-12 sm:pt-24 sm:pb-16 border-t border-neutral-800">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {/* Site Info */}
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                            <CleaningIcon />
                        </div>
                        <span className="font-bold">دليل التنظيف</span>
                    </div>
                    <p className="text-sm text-neutral-400 mb-4">
                        دليل معلوماتي عن خدمات التنظيف المختلفة في مدينة الرياض. نوفر معلومات مفيدة تساعدك على فهم احتياجات التنظيف المتنوعة.
                    </p>
                </div>

                {/* Services */}
                <div>
                    <h4 className="font-semibold mb-4">الخدمات</h4>
                    <ul className="space-y-2 text-sm text-neutral-400">
                        {services.map((service, index) => (
                            <li key={index}>
                                <Link href={service.href}>{service.name}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* About */}
                <div>
                    <h4 className="font-semibold mb-4">عن الدليل</h4>
                    <p className="text-sm text-neutral-400">
                        هذا الموقع يقدم معلومات عامة عن خدمات التنظيف في الرياض. المحتوى معلوماتي ويهدف لمساعدة القراء على فهم طبيعة هذه الخدمات.
                    </p>
                </div>
            </div>

            <div className="mt-12 pt-8 border-t border-neutral-800 text-center">
                <p className="text-sm text-neutral-500">
                    دليل خدمات التنظيف في الرياض
                </p>
            </div>
        </footer>
    );
}

function CleaningIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-primary-content">
            <path fillRule="evenodd" d="M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813A3.75 3.75 0 0 0 7.466 7.89l.813-2.846A.75.75 0 0 1 9 4.5Z" clipRule="evenodd" />
        </svg>
    );
}
