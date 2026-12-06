import React from 'react';
import plate from './assets/plate-spine.jpg';

const MAIL = 'dr.zaradortho@gmail.com';
const MOBILE = '0111 355 1637';
const MOBILE_TEL = 'tel:+201113551637';
const OBUR_BOOK = '0109 858 7098';
const SHOKR_BOOK = '0102 647 6838';

const SERVICES = [
  'علاج مشاكل العمود الفقري والمشاكل العصبية المرتبطة به',
  'جراحات العمود الفقري — الفقرات القطنية',
  'العمليات الجراحية بالمنظار للركبتين والكتفين',
  'الاستبدال التام لمفصلي الورك والركبة',
  'إصلاح كسور العظام والمفاصل — بالعلاج التحفظي والعمليات',
  'علاج إصابات الملاعب والرياضيين',
  'جراحات الحوض المختلفة',
  'مشاكل العظام في الأطفال — التشوهات وتقوس الساقين وتطويل العظام',
];

export function App() {
  return (
    <div className="page">
      <aside className="rail" aria-hidden="true">
        <span className="rn">د. محمد عبدالله زرد</span>
        <span className="rp lat">{MOBILE}</span>
      </aside>

      <main className="main">
        <header className="hd">
          <p className="spec">استشاري جراحة العظام والمفاصل والعمود الفقري وإصابات الملاعب</p>
          <p className="since">منذ 2007</p>
        </header>

        <section className="hero">
          <h1>د. محمد عبدالله زرد</h1>
          <p className="lede">
            الرعاية التفاعلية والمسئولة — الاهتمام والعناية يأتيان أولًا. أعطيك الوقت الكافي لشرح
            مشكلتك، وأشرحها لك بأبسط صورة، مع متابعة دقيقة للعلاج.
          </p>
          <p className="places">عيادة العبور · عيادة كفر شكر</p>
        </section>

        <section className="band" id="services">
          <div className="mark">
            <span className="num lat">01</span>
            <h2>الخدمات</h2>
          </div>
          <ol className="list">
            {SERVICES.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>

        <section className="band" id="clinics">
          <div className="mark">
            <span className="num lat">02</span>
            <h2>العيادتان</h2>
          </div>
          <div className="clinics">
            <div className="cl">
              <p className="cn">عيادة العبور — القاهرة</p>
              <p className="ca">مدينة العبور، الحي التاسع، ميديكال ديستينيشن، مدخل عباس العقاد، عيادة <span className="lat nowrap">G 3/4/5</span></p>
              <dl>
                <div><dt>الأيام</dt><dd>السبت والاثنين والخميس</dd></div>
                <div><dt>المواعيد</dt><dd>من 7:30 إلى 10 مساءً</dd></div>
                <div><dt>الحجز</dt><dd><a className="lat" href="tel:+201098587098">{OBUR_BOOK}</a></dd></div>
              </dl>
            </div>
            <div className="cl">
              <p className="cn">عيادة كفر شكر — القليوبية</p>
              <p className="ca">٢ شارع جمال عبدالناصر، بجوار الموقف العمومي</p>
              <dl>
                <div><dt>الأيام</dt><dd>جميع الأيام عدا الثلاثاء والجمعة</dd></div>
                <div><dt>المواعيد</dt><dd>من 2 إلى 5:30 مساءً</dd></div>
                <div><dt>الحجز</dt><dd><a className="lat" href="tel:+201026476838">{SHOKR_BOOK}</a></dd></div>
              </dl>
            </div>
          </div>
          <p className="fine">مواعيد الاستشارة والزيارة تُحدَّد مسبقًا، والحجز المسبق بالهاتف.</p>
        </section>

        <section className="band" id="about">
          <div className="mark">
            <span className="num lat">03</span>
            <h2>عن الطبيب</h2>
          </div>
          <div className="about">
            <p>
              بعد سنوات من العمل والدراسة، بدأت ممارسة العمل كجراح عظام وعمود فقري، مع سعي مستمر
              لتطوير الخدمة الطبية، وتطبيق فلسفة العمل: الرعاية المسئولة والتشاركية.
            </p>
            <p>
              ولنشر الوعي الطبي بأمانة علمية وبصورة مبسطة، للعيادة قناة على يوتيوب باسم{' '}
              <span className="lat nowrap">Dr. Zarad Ortho</span>.
            </p>
          </div>
        </section>

        <section className="plateband" aria-label="لوحة تشريحية">
          <figure>
            <img src={plate} alt="لوحة تشريحية للعمود الفقري بمنظرين، جانبي وخلفي، من كتاب تشريح صدر عام 1902." />
            <figcaption>
              <span className="pn lat">Fig. 145</span>
              <span className="cap">العمود الفقري، منظر جانبي ومنظر خلفي. لوحة من كتاب تشريح صدر عام
              1902، ملك عام، وليست صورة من العيادة.</span>
              <span className="cite lat">Gerrish, Text-book of Anatomy, 1902 · Public domain</span>
            </figcaption>
          </figure>
        </section>

        <section className="band last" id="contact">
          <div className="mark">
            <span className="num lat">04</span>
            <h2>التواصل</h2>
          </div>
          <div className="contact">
            <p className="big"><a className="lat" href={MOBILE_TEL}>{MOBILE}</a></p>
            <p className="em"><a className="lat" href={`mailto:${MAIL}`}>{MAIL}</a></p>
          </div>
        </section>

        <footer className="ft">
          <p className="fn">د. محمد عبدالله زرد — جراحة العظام والمفاصل والعمود الفقري</p>
          <p>
            صفحة عرض غير رسمية لتصميم مقترح، وليست الموقع الرسمي. البيانات والمواعيد والعناوين من
            موقع العيادة.
          </p>
        </footer>
      </main>
    </div>
  );
}
