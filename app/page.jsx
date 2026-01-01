import Link from 'next/link';

const services = [
    { name: 'شركة تنظيف بالرياض فلبينيين', href: '/khadamat/tanzeef-felbinyeen', desc: 'خدمات التنظيف بأيدي عمالة فلبينية مدربة' },
    { name: 'شركة تنظيف بيارات بالرياض', href: '/khadamat/tanzeef-bayarat', desc: 'شفط وتنظيف البيارات والصرف الصحي' },
    { name: 'شركة تنظيف خزانات بالرياض', href: '/khadamat/tanzeef-khazanat', desc: 'تنظيف وتعقيم خزانات المياه' },
    { name: 'شركة تنظيف شقق بالرياض', href: '/khadamat/tanzeef-sheqaq', desc: 'تنظيف الشقق السكنية بمختلف أحجامها' },
    { name: 'شركة تنظيف فلل بالرياض', href: '/khadamat/tanzeef-felal', desc: 'تنظيف الفلل بما يشمل الحدائق والمسابح' },
    { name: 'شركة تنظيف قصور بالرياض', href: '/khadamat/tanzeef-qosour', desc: 'تنظيف القصور والمباني الكبيرة' },
    { name: 'شركة تنظيف كنب بالرياض', href: '/khadamat/tanzeef-kanab', desc: 'تنظيف الكنب والأثاث المنجد' },
    { name: 'شركة تنظيف مجالس بالرياض', href: '/khadamat/tanzeef-majalis', desc: 'تنظيف المجالس العربية والسجاد' },
    { name: 'شركة تنظيف مسابح بالرياض', href: '/khadamat/tanzeef-masabeh', desc: 'تنظيف وصيانة المسابح المنزلية' },
    { name: 'شركة تنظيف مساجد بالرياض', href: '/khadamat/tanzeef-masajed', desc: 'تنظيف المساجد والفرش والسجاد' },
    { name: 'شركة تنظيف مطابخ بالرياض', href: '/khadamat/tanzeef-matabikh', desc: 'تنظيف المطابخ وإزالة الدهون' },
    { name: 'شركة تنظيف مكيفات بالرياض', href: '/khadamat/tanzeef-mokayfat', desc: 'تنظيف وصيانة أجهزة التكييف' },
    { name: 'شركة تنظيف منازل بالرياض', href: '/khadamat/tanzeef-manazil', desc: 'خدمات تنظيف المنازل الشاملة' },
    { name: 'شركة تنظيف موكيت بالرياض', href: '/khadamat/tanzeef-moket', desc: 'تنظيف الموكيت والسجاد بالبخار' },
    { name: 'شركة تنظيف واجهات زجاج بالرياض', href: '/khadamat/tanzeef-wajehat', desc: 'تنظيف الواجهات الزجاجية للمباني' }
];

export const metadata = {
    title: 'خدمات التنظيف في الرياض - دليل شامل',
    description: 'دليل معلوماتي شامل عن خدمات التنظيف المتنوعة في مدينة الرياض. تعرف على أنواع خدمات التنظيف المختلفة للمنازل والفلل والمباني.'
};

export default function Page() {
    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            {/* Hero Section */}
            <section className="pt-4 sm:pt-8">
                <h1 className="mb-6 text-3xl font-bold sm:text-4xl lg:text-5xl leading-relaxed">
                    خدمات تنظيف متنوعة للمنازل والمباني في مدينة الرياض
                </h1>
                <p className="text-lg text-neutral-300 leading-relaxed">
                    مدينة الرياض تتميز بمناخها الصحراوي الجاف، حيث تكثر العواصف الرملية والغبار خصوصاً في فصلي الربيع والصيف.
                    هذا الطقس يجعل الحاجة للتنظيف المنتظم أمراً ضرورياً للحفاظ على نظافة المنازل والمباني.
                    كما أن ارتفاع درجات الحرارة يتطلب اهتماماً خاصاً بتنظيف المكيفات والخزانات لضمان جودة الهواء والماء.
                </p>
            </section>

            {/* Services List Section */}
            <section>
                <h2 className="mb-6 text-2xl font-bold sm:text-3xl">أنواع خدمات التنظيف</h2>
                <p className="text-neutral-300 mb-8">
                    تتنوع خدمات التنظيف في الرياض لتشمل عدة تخصصات، كل منها يلبي احتياجاً معيناً. فيما يلي قائمة بأهم هذه الخدمات:
                </p>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <Link
                            key={index}
                            href={service.href}
                            className="block p-5 rounded-xl bg-neutral-900/50 border border-neutral-800 hover:border-primary/50 transition-colors no-underline"
                        >
                            <h3 className="font-semibold mb-2 text-white">{service.name}</h3>
                            <p className="text-sm text-neutral-400">{service.desc}</p>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Information Section */}
            <section>
                <h2 className="mb-6 text-2xl font-bold sm:text-3xl">كيف تختلف احتياجات التنظيف حسب نوع المكان</h2>
                <div className="space-y-4 text-neutral-300 leading-relaxed">
                    <p>
                        تختلف متطلبات التنظيف بشكل كبير حسب طبيعة المكان ونوع الاستخدام. الشقق الصغيرة مثلاً تحتاج لتنظيف دوري بسيط،
                        بينما الفلل والقصور تتطلب جهداً أكبر نظراً لمساحاتها الواسعة وتعدد غرفها ومرافقها.
                    </p>
                    <p>
                        المساجد لها خصوصية في التنظيف تتعلق بنظافة السجاد والفرش التي يصلي عليها المصلون،
                        وتحتاج لعناية خاصة بالتهوية والتعطير. أما المسابح فتتطلب تنظيفاً تقنياً يشمل موازنة الكلور وتنظيف الفلاتر.
                    </p>
                    <p>
                        خزانات المياه في الرياض تحتاج لتنظيف دوري كل ستة أشهر تقريباً بسبب تراكم الرواسب،
                        والمكيفات تحتاج صيانة قبل موسم الصيف لضمان كفاءتها في ظل الحرارة العالية.
                    </p>
                    <p>
                        بعض المواقع المتخصصة توفر شروحات أوسع عن تفاصيل خدمات التنظيف في الرياض،
                        مثل <a href="https://nadafhpro.com/" className="text-primary hover:underline" rel="noopener">هذا الدليل</a> الذي يتناول الموضوع بشكل تفصيلي.
                    </p>
                </div>
            </section>

            {/* Tips Section */}
            <section>
                <h2 className="mb-6 text-2xl font-bold sm:text-3xl">نصائح عامة للحفاظ على نظافة المنزل</h2>
                <div className="space-y-4 text-neutral-300 leading-relaxed">
                    <p>
                        التنظيف المنتظم أفضل من التنظيف العميق المتباعد. يُفضل تخصيص وقت يومي قصير لترتيب الأغراض ومسح الأسطح،
                        مع تنظيف أعمق مرة أسبوعياً.
                    </p>
                    <p>
                        في الرياض تحديداً، يُنصح بإغلاق النوافذ في أوقات العواصف الرملية واستخدام فلاتر هواء جيدة.
                        كما يُفضل تنظيف فلاتر المكيفات شهرياً في موسم الصيف.
                    </p>
                    <p>
                        الأثاث المنجد كالكنب والمجالس يتأثر بالغبار، لذا يُنصح بتغطيته عند عدم الاستخدام
                        أو استخدام أغطية قابلة للغسل.
                    </p>
                </div>
            </section>

            {/* Areas Section */}
            <section>
                <h2 className="mb-6 text-2xl font-bold sm:text-3xl">مناطق الرياض</h2>
                <p className="text-neutral-300 mb-6">
                    تنتشر خدمات التنظيف في مختلف أحياء الرياض، من الأحياء الشمالية كالملقا والياسمين،
                    إلى الأحياء الشرقية والغربية والجنوبية. كل منطقة لها طبيعتها من حيث نوع المباني السائد.
                </p>
                <div className="flex flex-wrap gap-3">
                    {['العليا', 'الملقا', 'النخيل', 'الروضة', 'المروج', 'الياسمين',
                      'الصحافة', 'الربوة', 'الوادي', 'السليمانية', 'الحمراء', 'الازدهار'].map((area) => (
                        <span key={area} className="px-4 py-2 rounded-full bg-neutral-800 text-sm">
                            {area}
                        </span>
                    ))}
                </div>
            </section>
        </div>
    );
}
