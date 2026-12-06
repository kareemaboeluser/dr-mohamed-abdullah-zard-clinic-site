import portrait from './photos/portrait.png';
import physio from './photos/physio.jpg';
import child from './photos/child.jpg';
import xray from './photos/xray.jpg';

const WA = 'https://wa.me/201098587098?text=' + encodeURIComponent('السلام عليكم، أرغب في حجز موعد بعيادة د. محمد زرد.');
const TEL_CAIRO = 'tel:01098587098';
const TEL_QAL = 'tel:01026476838';
const MAIL = 'mailto:dr.zaradortho@gmail.com';

const groups = [
    {
        t: 'العمود الفقري',
        en: 'Spine',
        items: ['علاج مشاكل العمود الفقري والمشاكل العصبية المرتبطة به', 'جراحات العمود الفقري — الفقرات القطنية'],
    },
    {
        t: 'الركبة والكتف',
        en: 'Knee & shoulder',
        items: ['عمليات بالمنظار للركبتين والكتفين', 'الاستبدال التام لمفصلي الورك والركبة'],
    },
    {
        t: 'الكسور وإصابات الملاعب',
        en: 'Trauma & sports',
        items: ['إصلاح كسور العظام والمفاصل — تحفظي وجراحي', 'إصابات الملاعب والرياضيين', 'جراحات الحوض المختلفة'],
    },
    {
        t: 'عظام الأطفال',
        en: 'Paediatric ortho',
        items: ['إصلاح التشوهات والعيوب الخلقية ومشاكل النمو (مثل تقوس الساقين)', 'تطويل العظام'],
    },
];

function Spine() {
    const discs = Array.from({ length: 13 });
    return (
        <div className="zs-spine" aria-hidden="true">
            <div className="zs-spine__stack">
                {discs.map((_, i) => (
                    <span
                        className="zs-vert"
                        key={i}
                        style={{
                            transform: `rotateX(90deg) translateZ(${(i - 6) * 19}px)`,
                            opacity: 0.35 + (i / 12) * 0.65,
                        }}
                    />
                ))}
            </div>
        </div>
    );
}

export function App() {
    return (
        <div className="zs-page">
            <header className="zs-top">
                <div className="zs-top__inner">
                    <a className="zs-brand" href="#top">
                        <span className="zs-brand__mark" aria-hidden="true">ز</span>
                        <span>
                            <strong>د. محمد عبدالله زرد</strong>
                            <em>جراحة العظام والمفاصل</em>
                        </span>
                    </a>
                    <nav className="zs-nav">
                        <a href="#services">الخدمات</a>
                        <a href="#clinics">العيادات</a>
                        <a href="#booking">الحجز</a>
                        <a href="#contact">التواصل</a>
                    </nav>
                    <a className="zs-call" href={WA}>
                        احجز على واتساب
                    </a>
                </div>
            </header>

            <main id="top">
                <section className="zs-hero">
                    <div className="zs-hero__grid" aria-hidden="true" />
                    <div className="zs-hero__inner">
                        <div className="zs-hero__copy">
                            <p className="zs-eyebrow">عيادات د. محمد عبدالله زرد — العبور وكفر شكر</p>
                            <h1 className="zs-h1">
                                د. محمد
                                <br />
                                عبدالله زرد
                            </h1>
                            <p className="zs-role">
                                استشاري جراحة العظام والمفاصل والعمود الفقري وإصابات الملاعب
                            </p>
                            <p className="zs-lede">
                                يمارس جراحة العظام منذ 2007. فلسفة العيادة: الرعاية التفاعلية والمسئولة — وقت كافٍ
                                لشرح المشكلة، وخطة علاج واضحة، ومتابعة مباشرة.
                            </p>
                            <div className="zs-cta">
                                <a className="zs-btn zs-btn--green" href={WA}>
                                    احجز على واتساب
                                </a>
                                <a className="zs-btn zs-btn--line" href={TEL_CAIRO}>
                                    عيادة العبور: <span className="zs-num">0109 858 7098</span>
                                </a>
                            </div>
                            <p className="zs-fine">صفحة تعريفية غير رسمية — الأرقام والمواعيد منقولة من صفحة العيادة.</p>
                        </div>
                        <div className="zs-hero__stage">
                            <Spine />
                            <figure className="zs-portrait">
                                <img src={portrait} alt="صورة د. محمد عبدالله زرد من صفحة العيادة الرسمية" />
                                <figcaption>
                                    <strong>د. م. أ. زرد</strong>
                                    <span>Orthopaedic Surgeon — since 2007</span>
                                </figcaption>
                            </figure>
                        </div>
                    </div>
                    <div className="zs-strip">
                        <span>جراحة العمود الفقري</span>
                        <span>مناظير الركبة والكتف</span>
                        <span>استبدال المفاصل</span>
                        <span>إصابات الملاعب</span>
                        <span>عظام الأطفال</span>
                    </div>
                </section>

                <section className="zs-services" id="services">
                    <div className="zs-wrap">
                        <div className="zs-head">
                            <p className="zs-kicker">الخدمات</p>
                            <h2 className="zs-h2">أربع مجموعات علاجية</h2>
                            <p className="zs-note">كما هي منشورة على صفحة العيادة، دون إضافة أسعار أو مدد.</p>
                        </div>
                        <div className="zs-groups">
                            {groups.map((g, i) => (
                                <article className="zs-group" key={g.t}>
                                    <span className="zs-group__i">{String(i + 1).padStart(2, '0')}</span>
                                    <h3>{g.t}</h3>
                                    <p className="zs-group__en">{g.en}</p>
                                    <ul>
                                        {g.items.map((it) => (
                                            <li key={it}>{it}</li>
                                        ))}
                                    </ul>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="zs-band">
                    <div className="zs-band__img">
                        <img src={physio} alt="صورة علاج طبيعي من صفحة العيادة" />
                    </div>
                    <div className="zs-band__txt">
                        <p className="zs-kicker">فلسفة العيادة</p>
                        <h2 className="zs-h2 zs-h2--light">Reactive &amp; Responsible Care</h2>
                        <p>
                            كشف طبي، ووقت كافٍ لشرح المشكلة بالتبسيط، ومتابعة للخطة العلاجية، مع متابعة مباشرة
                            للمريض خارج أوقات العيادة عبر وسائل الاتصال الموضحة على الروشتة.
                        </p>
                        <a className="zs-btn zs-btn--bone" href={WA}>
                            راسل العيادة
                        </a>
                    </div>
                </section>

                <section className="zs-clinics" id="clinics">
                    <div className="zs-wrap">
                        <div className="zs-head">
                            <p className="zs-kicker">العيادات</p>
                            <h2 className="zs-h2">عيادتان</h2>
                        </div>
                        <div className="zs-clinic-grid">
                            <article className="zs-clinic">
                                <h3>عيادة القاهرة — العبور</h3>
                                <p className="zs-addr">
                                    مدينة العبور، الحي التاسع، ميديكال ديستينيشن، مدخل عباس العقاد، عيادة رقم G 3/4/5
                                </p>
                                <dl className="zs-dl">
                                    <div>
                                        <dt>الأيام</dt>
                                        <dd>السبت / الاثنين / الخميس</dd>
                                    </div>
                                    <div>
                                        <dt>التوقيت</dt>
                                        <dd>٧:٣٠ – ١٠ مساءً</dd>
                                    </div>
                                    <div>
                                        <dt>الحجز</dt>
                                        <dd>
                                            <span className="zs-num">0109 858 7098</span> — بحجز مسبق بالهاتف
                                        </dd>
                                    </div>
                                </dl>
                            </article>
                            <article className="zs-clinic">
                                <h3>عيادة القليوبية — كفر شكر</h3>
                                <p className="zs-addr">٢ ش جمال عبدالناصر، بجوار الموقف العمومي</p>
                                <dl className="zs-dl">
                                    <div>
                                        <dt>الأيام</dt>
                                        <dd>جميع الأيام عدا الثلاثاء والجمعة</dd>
                                    </div>
                                    <div>
                                        <dt>التوقيت</dt>
                                        <dd>٢ – ٥:٣٠ مساءً</dd>
                                    </div>
                                    <div>
                                        <dt>الحجز</dt>
                                        <dd>
                                            أ/ علي عبدالرازق — <span className="zs-num">0102 647 6838</span>
                                        </dd>
                                    </div>
                                </dl>
                            </article>
                        </div>
                        <div className="zs-figrow">
                            <figure className="zs-fig">
                                <img src={child} alt="صورة توضيحية (Stock) — أم وابنتها" />
                            </figure>
                            <div className="zs-fig__txt">
                                <h3>تغيير الموعد</h3>
                                <p>
                                    تطلب صفحة العيادة الاتصال برقم الحجز قبل الموعد بيوم، أو قبل الموعد بثلاث ساعات
                                    على الأقل في نفس اليوم.
                                </p>
                                <p className="zs-small">
                                    لمتابعة المحتوى الطبي: قناة <span className="zs-num">Dr. Zarad Ortho</span> على يوتيوب.
                                </p>
                            </div>
                            <figure className="zs-fig zs-fig--xray">
                                <img src={xray} alt="صورة أشعة من صفحة العيادة" />
                            </figure>
                        </div>
                    </div>
                </section>

                <section className="zs-booking" id="booking">
                    <div className="zs-wrap zs-booking__inner">
                        <div>
                            <p className="zs-kicker">الحجز</p>
                            <h2 className="zs-h2">أرقام الحجز والاستعلام</h2>
                        </div>
                        <div className="zs-booking__cards">
                            <a className="zs-bcard" href={WA}>
                                <span>عيادة العبور — واتساب</span>
                                <strong className="zs-num">0109 858 7098</strong>
                            </a>
                            <a className="zs-bcard" href={TEL_QAL}>
                                <span>عيادة كفر شكر — أ/ علي عبدالرازق</span>
                                <strong className="zs-num">0102 647 6838</strong>
                            </a>
                            <a className="zs-bcard" href={MAIL}>
                                <span>البريد الإلكتروني</span>
                                <strong className="zs-num zs-num--mail">dr.zaradortho@gmail.com</strong>
                            </a>
                        </div>
                    </div>
                </section>

                <section className="zs-contact" id="contact">
                    <div className="zs-wrap">
                        <h2 className="zs-h2">تواصل معنا</h2>
                        <p className="zs-contact__note">
                            عيادة القاهرة: مدينة العبور، الحي التاسع، ميديكال ديستينيشن — عيادة القليوبية: كفر شكر،
                            ٢ ش جمال عبدالناصر. للوصول: ابحث على خرائط جوجل أو الخرائط على الهاتف باسم
                            «د. محمد عبدالله زرد».
                        </p>
                        <a className="zs-btn zs-btn--green" href={WA}>
                            احجز على واتساب
                        </a>
                    </div>
                </section>
            </main>

            <footer className="zs-foot">
                <p>صفحة تعريفية غير رسمية — الصور والشعار من صفحة العيادة الرسمية.</p>
            </footer>
        </div>
    );
}
