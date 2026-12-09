'use client';

import { useLanguage } from '@/components/LanguageProvider';

export default function PrivacyPolicyPage() {
  const { isArabic } = useLanguage();

  return (
    <div className="bg-gradient-to-b from-[#EAFBF8] via-white to-white py-12 px-4 sm:px-6">
      <article className="max-w-[860px] mx-auto bg-white rounded-3xl border border-[#CBE7E2] p-7 sm:p-11 space-y-7 text-[#3D496B] text-sm leading-relaxed">
        <header className="space-y-2 border-b border-[#EBF7F5] pb-5">
          <p className="text-xs font-medium text-[#4A5578]">
            {isArabic ? 'Dummyticketksa.com · قانوني' : 'Dummyticketksa.com · Legal'}
          </p>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1D2766] tracking-tight">
            {isArabic
              ? 'سياسة الخصوصية — Dummyticketksa.com'
              : 'Privacy Policy — Dummyticketksa.com'}
          </h1>
          <p className="text-xs font-medium text-[#0F766E]">
            {isArabic ? 'آخر تحديث: ديسمبر 2026' : 'Last Updated: December 2026'}
          </p>
        </header>

        <div className="space-y-3">
          <p>
            {isArabic
              ? 'مرحباً بكم في Dummyticketksa.com ("الموقع" أو "نحن" أو "لنا"). نحن ملتزمون بحماية خصوصيتك وصون معلوماتك الشخصية. توضح سياسة الخصوصية هذه كيفية جمعنا لبياناتك واستخدامها وتخزينها ومشاركتها وحمايتها عند زيارتك لموقع Dummyticketksa.com أو شرائك لخدمات حجز الطيران وخطوط سير السفر لدينا.'
              : 'Welcome to Dummyticketksa.com ("Website," "we," "us," or "our"). We are committed to protecting your privacy and safeguarding your personal information. This Privacy Policy explains how we collect, use, store, share, and protect your data when you visit Dummyticketksa.com or purchase our flight reservation and travel itinerary services.'}
          </p>
          <p>
            {isArabic
              ? 'باستخدامك لموقعنا الإلكتروني أو تقديمك لطلب، فإنك توافق على الممارسات الموضحة في سياسة الخصوصية هذه.'
              : 'By using our Website or submitting an order, you consent to the practices described in this Privacy Policy.'}
          </p>
        </div>

        {/* Section 1 */}
        <section className="space-y-3">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '1. المعلومات التي نجمعها' : '1. Information We Collect'}
          </h2>
          <p>
            {isArabic
              ? 'لمعالجة وتسليم حجوزات الطيران القابلة للتحقق وخطوط سير السفر، نجمع فقط المعلومات الضرورية لتنفيذ طلبك والحفاظ على أمان الموقع:'
              : 'To process and deliver verifiable flight reservations and travel itineraries, we collect only the information necessary to fulfill your order and maintain website security:'}
          </p>
          <ul className="list-disc ps-5 space-y-2">
            <li>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? 'بيانات المسافر والطلب: '
                  : 'Passenger & Order Information: '}
              </strong>
              {isArabic
                ? 'الاسم الكامل (كما هو مدون في جواز السفر)، وعنوان البريد الإلكتروني، ورقم الهاتف/واتساب، وتواريخ السفر، ومدن المغادرة والوصول، وتفضيلات الرحلة، و(عندما تطلب شركات طيران محددة ذلك) رقم جواز السفر أو الجنسية أو تاريخ الميلاد.'
                : 'Full name (as shown on your passport), email address, phone/WhatsApp number, travel dates, departure and arrival cities, flight preferences, and (when required by specific airlines) passport number, nationality, or date of birth.'}
            </li>
            <li>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? 'معلومات الدفع والمعاملات: '
                  : 'Payment & Transaction Information: '}
              </strong>
              {isArabic
                ? 'حالة الدفع، ومعرّف المعاملة، ومبلغ الطلب (بالريال السعودي أو العملات المدعومة)، ونوع وسيلة الدفع (بطاقة، محفظة رقمية، أو عملة رقمية)، ومعرّفات معاملات البلوكتشين (للمدفوعات بالعملات الرقمية). نحن لا نجمع أو نرى أو نخزن أرقام بطاقات الائتمان/الخصم الكاملة، أو رموز الأمان CVV، أو مفاتيح المحافظ الرقمية الخاصة.'
                : 'Payment status, transaction ID, order amount (in SAR or supported currencies), payment method type (card, digital wallet, or cryptocurrency), and blockchain transaction hashes (for crypto payments). We do not collect, see, or store full credit/debit card numbers, CVV codes, or private cryptocurrency wallet keys.'}
            </li>
            <li>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? 'البيانات التقنية وبيانات الاستخدام: '
                  : 'Technical & Usage Data: '}
              </strong>
              {isArabic
                ? 'عنوان IP، ونوع المتصفح، ومعلومات الجهاز، ومصدر الإحالة، والطوابع الزمنية للطلب التي تُجمع تلقائياً لمنع الاحتيال، والتحقق من قبول الطلب، والحفاظ على أداء الموقع.'
                : 'IP address, browser type, device information, referral source, and order timestamps collected automatically to prevent fraud, verify order acceptance, and maintain website performance.'}
            </li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '2. كيف نستخدم معلوماتك' : '2. How We Use Your Information'}
          </h2>
          <p>
            {isArabic
              ? 'نستخدم المعلومات التي نجمعها حصرياً للأغراض التالية:'
              : 'We use the information we collect strictly for the following purposes:'}
          </p>
          <ul className="list-disc ps-5 space-y-2">
            <li>
              <strong className="text-[#1D2766]">
                {isArabic ? 'تنفيذ الطلبات: ' : 'Order Fulfillment: '}
              </strong>
              {isArabic
                ? 'إنشاء حجز الطيران المؤقت الخاص بك (PNR) وتسليم مستند خط سير الرحلة عبر البريد الإلكتروني و/أو واتساب ضمن نافذة التسليم البالغة 30 دقيقة.'
                : 'Generating your temporary airline reservation (PNR) and delivering your itinerary document via email and/or WhatsApp within our 30-minute delivery window.'}
            </li>
            <li>
              <strong className="text-[#1D2766]">
                {isArabic ? 'دعم العملاء: ' : 'Customer Support: '}
              </strong>
              {isArabic
                ? 'الرد على الاستفسارات، ومعالجة تصحيحات الأخطاء المطبعية العاجلة قبل الإصدار، وحل مشكلات التسليم أو الدفع عبر support@dummyticketksa.com.'
                : 'Responding to inquiries, processing urgent pre-issuance typo corrections, and resolving delivery or payment issues via support@dummyticketksa.com.'}
            </li>
            <li>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? 'منع الاحتيال والدفاع ضد الاسترداد العكسي: '
                  : 'Fraud Prevention & Chargeback Defense: '}
              </strong>
              {isArabic
                ? 'التحقق من مشروعية الدفع، وإنفاذ الشروط والأحكام الخاصة بنا، والاحتفاظ بسجلات التسليم في حال وجود نزاعات دفع غير مصرح بها.'
                : 'Verifying payment legitimacy, enforcing our Terms and Conditions, and maintaining delivery logs in case of unauthorized payment disputes.'}
            </li>
            <li>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? 'الامتثال القانوني ولوائح العقوبات: '
                  : 'Legal & Sanctions Compliance: '}
              </strong>
              {isArabic
                ? 'الامتثال للوائح المالية المعمول بها، وفحوصات مكافحة الاحتيال، ومتطلبات العقوبات الدولية.'
                : 'Complying with applicable financial regulations, anti-fraud checks, and international sanctions requirements.'}
            </li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic
              ? '3. مشاركة معلوماتك مع أطراف ثالثة'
              : '3. Sharing Your Information with Third Parties'}
          </h2>
          <p>
            {isArabic
              ? 'نحن لا نبيع أو نؤجر أو نتاجر بمعلوماتك الشخصية للمسوقين أو لأطراف ثالثة. نشارك بياناتك فقط مع مزودي خدمات موثوقين مطلوبين بصرامة لتشغيل خدمتنا:'
              : 'We do not sell, rent, or trade your personal information to marketers or third parties. We share your data only with trusted service providers strictly required to operate our service:'}
          </p>
          <ul className="list-disc ps-5 space-y-2">
            <li>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? 'أنظمة حجز الطيران وشركاء السفر: '
                  : 'Airline Reservation Systems & Travel Partners: '}
              </strong>
              {isArabic
                ? 'تُرسل أسماء المسافرين وتفاصيل خط السير إلى أنظمة التوزيع العالمي المعتمدة (GDS) ومنصات حجز شركات الطيران حصرياً لإنشاء رمز PNR القابل للتحقق الخاص بك.'
                : 'Passenger names and itinerary details are transmitted to authorized Global Distribution Systems (GDS) and airline reservation platforms solely to generate your verifiable PNR.'}
            </li>
            <li>
              <strong className="text-[#1D2766]">
                {isArabic ? 'معالجو الدفع: ' : 'Payment Processors: '}
              </strong>
              {isArabic
                ? 'تُعالج جلسة الدفع الخاصة بك بأمان عبر بوابات دفع مشفرة تابعة لأطراف ثالثة (معالجات البطاقات أو المحافظ الرقمية أو العملات الرقمية). ويخضع تعاملهم مع تفاصيل الدفع الخاصة بك لسياسات الخصوصية الخاصة بهم.'
                : 'Your checkout session is handled securely by encrypted third-party payment gateways (card, digital wallet, or cryptocurrency processors). Their handling of your payment details is governed by their respective privacy policies.'}
            </li>
            <li>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? 'مزودو الاتصالات والاستضافة: '
                  : 'Communication & Hosting Providers: '}
              </strong>
              {isArabic
                ? 'خدمات الاستضافة السحابية الآمنة، وتسليم البريد الإلكتروني، والمراسلة المستخدمة لتشغيل موقع Dummyticketksa.com وإرسال مستنداتك.'
                : 'Secure cloud hosting, email delivery, and messaging services used to run Dummyticketksa.com and send your documents.'}
            </li>
            <li>
              <strong className="text-[#1D2766]">
                {isArabic ? 'الجهات القانونية: ' : 'Legal Authorities: '}
              </strong>
              {isArabic
                ? 'عندما يقتضي القانون المعمول به أو أمر قضائي أو طلب تنظيمي صحيح ذلك.'
                : 'When required by applicable law, court order, or valid regulatory request.'}
            </li>
          </ul>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic
              ? '4. ملفات تعريف الارتباط وتقنيات التتبع'
              : '4. Cookies and Tracking Technologies'}
          </h2>
          <p>
            {isArabic
              ? 'يستخدم موقع Dummyticketksa.com ملفات تعريف الارتباط الأساسية وأدوات التحليل الأولية من أجل:'
              : 'Dummyticketksa.com uses essential cookies and basic analytics tools to:'}
          </p>
          <ul className="list-disc ps-5 space-y-1">
            <li>
              {isArabic
                ? 'إبقاء جلسة الدفع الخاصة بك نشطة أثناء إتمام حجزك؛'
                : 'Keep your checkout session active while you complete your booking;'}
            </li>
            <li>
              {isArabic
                ? 'تذكر تفضيلات العملة واللغة؛'
                : 'Remember currency and language preferences;'}
            </li>
            <li>
              {isArabic
                ? 'مراقبة أداء الموقع والحماية من البريد العشوائي أو إساءة الاستخدام الآلية.'
                : 'Monitor website performance and protect against automated spam or abuse.'}
            </li>
          </ul>
          <p>
            {isArabic
              ? 'يمكنك تعطيل ملفات تعريف الارتباط أو مسحها من خلال إعدادات متصفحك في أي وقت، مع العلم أن ذلك قد يؤثر على وظائف إتمام الطلب.'
              : 'You can disable or clear cookies through your browser settings at any time, though doing so may affect checkout functionality.'}
          </p>
        </section>

        {/* Section 5 */}
        <section className="space-y-3">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic
              ? '5. الاحتفاظ بالبيانات والأمان'
              : '5. Data Retention and Security'}
          </h2>
          <ul className="list-disc ps-5 space-y-2">
            <li>
              <strong className="text-[#1D2766]">
                {isArabic ? 'التدابير الأمنية: ' : 'Security Measures: '}
              </strong>
              {isArabic
                ? 'نستخدم تشفير SSL/TLS (HTTPS)، وصلاحيات وصول إدارية مقيدة، وبوابات دفع آمنة تابعة لأطراف ثالثة لحماية بياناتك الشخصية من الوصول غير المصرح به أو التعديل أو الإفصاح.'
                : 'We use SSL/TLS encryption (HTTPS), restricted administrative access, and secure third-party payment gateways to protect your personal data against unauthorized access, alteration, or disclosure.'}
            </li>
            <li>
              <strong className="text-[#1D2766]">
                {isArabic ? 'فترة الاحتفاظ: ' : 'Retention Period: '}
              </strong>
              {isArabic
                ? 'يتم الاحتفاظ ببيانات المسافرين وسجلات الطلبات فقط للمدة اللازمة لتنفيذ حجزك، وتقديم دعم العملاء، وحل نزاعات الدفع أو طلبات الاسترداد العكسي المحتملة، والوفاء بالالتزامات المحاسبية أو الامتثالية المعمول بها، وبعد ذلك تُحذف أو تُجهّل هويتها بشكل آمن.'
                : 'Passenger details and order records are retained only for as long as necessary to fulfill your booking, provide customer support, resolve potential payment disputes/chargebacks, and satisfy applicable accounting or compliance obligations, after which they are securely deleted or anonymized.'}
            </li>
          </ul>
        </section>

        {/* Section 6 */}
        <section className="space-y-3">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '6. حقوق الخصوصية الخاصة بك' : '6. Your Privacy Rights'}
          </h2>
          <p>
            {isArabic
              ? 'بموجب قوانين حماية البيانات المعمول بها، قد يكون لك الحق في:'
              : 'Depending on applicable data protection laws, you may have the right to:'}
          </p>
          <ul className="list-disc ps-5 space-y-2">
            <li>
              <strong className="text-[#1D2766]">
                {isArabic ? 'الوصول والتصحيح: ' : 'Access & Correction: '}
              </strong>
              {isArabic
                ? 'طلب الاطلاع على المعلومات الشخصية التي نحتفظ بها عنك أو طلب تصحيح البيانات غير الدقيقة.'
                : 'Request access to the personal information we hold about you or ask us to correct inaccurate details.'}
            </li>
            <li>
              <strong className="text-[#1D2766]">
                {isArabic ? 'الحذف: ' : 'Deletion: '}
              </strong>
              {isArabic
                ? 'طلب حذف بياناتك الشخصية بمجرد تنفيذ طلبك وانتهاء أي فترة احتفاظ قانونية أو فترة تسوية نزاعات سارية.'
                : 'Request deletion of your personal data once your order has been fulfilled and any statutory retention or dispute resolution period has expired.'}
            </li>
            <li>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? 'سحب الموافقة والاعتراض: '
                  : 'Consent Withdrawal & Objection: '}
              </strong>
              {isArabic
                ? 'سحب الموافقة أو الاعتراض على المعالجة غير الأساسية، بما في ذلك تعطيل ملفات تعريف الارتباط غير الضرورية عبر إعدادات المتصفح.'
                : 'Withdraw consent or object to non-essential processing, including disabling non-essential cookies via your browser settings.'}
            </li>
          </ul>
          <p>
            {isArabic
              ? 'لممارسة أي من هذه الحقوق، يرجى التواصل معنا عبر support@dummyticketksa.com. قد نطلب التحقق من هويتك أو تفاصيل طلبك قبل تنفيذ الطلب.'
              : 'To exercise any of these rights, please contact us at support@dummyticketksa.com. We may verify your identity or order details before fulfilling your request.'}
          </p>
        </section>

        {/* Section 7 */}
        <section className="space-y-2">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '7. روابط الأطراف الثالثة' : '7. Third-Party Links'}
          </h2>
          <p>
            {isArabic
              ? 'قد يحتوي موقع Dummyticketksa.com على روابط لمواقع شركات طيران خارجية ("إدارة الحجز")، أو بوابات دفع تابعة لأطراف ثالثة، أو منصات مراسلة مثل واتساب. نحن لسنا مسؤولين عن ممارسات الخصوصية أو الأمان أو المحتوى الخاص بتلك المواقع الخارجية، ونشجعك على مراجعة سياسات الخصوصية الخاصة بها.'
              : 'Dummyticketksa.com may contain links to external airline websites ("Manage My Booking"), third-party payment gateways, or messaging platforms such as WhatsApp. We are not responsible for the privacy practices, security, or content of external websites, and we encourage you to review their respective privacy policies.'}
          </p>
        </section>

        {/* Section 8 */}
        <section className="space-y-2">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '8. خصوصية الأطفال' : "8. Children's Privacy"}
          </h2>
          <p>
            {isArabic
              ? 'موقعنا وخدماتنا مخصصة حصرياً للأفراد الذين تبلغ أعمارهم 18 عاماً فأكثر. نحن لا نجمع عن قصد معلومات شخصية مباشرة من القاصرين دون سن 18 عاماً. وتُستخدم بيانات المسافرين للأطفال أو الرضع المرافقين المقدمة من أحد الوالدين أو ولي الأمر البالغ أثناء الحجز حصرياً لإصدار خط سير السفر المطلوب.'
              : 'Our Website and services are intended strictly for individuals aged 18 years and older. We do not knowingly collect personal information directly from minors under 18. Passenger details for accompanied children or infants submitted by an adult parent or guardian during a booking are used solely to generate the requested travel itinerary.'}
          </p>
        </section>

        {/* Section 9 */}
        <section className="space-y-2">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic
              ? '9. التحديثات على سياسة الخصوصية هذه'
              : '9. Updates to This Privacy Policy'}
          </h2>
          <p>
            {isArabic
              ? 'قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر لتعكس التغييرات في خدماتنا أو المتطلبات القانونية أو الممارسات الأمنية. وسيتم نشر أي تحديثات على هذه الصفحة مع تعديل تاريخ "آخر تحديث". ويشكل استمرارك في استخدام Dummyticketksa.com بعد نشر التغييرات موافقةً على سياسة الخصوصية المحدثة.'
              : 'We may update this Privacy Policy from time to time to reflect changes in our services, legal requirements, or security practices. Any updates will be posted on this page with a revised "Last Updated" date. Continued use of Dummyticketksa.com after changes are posted constitutes acceptance of the updated Privacy Policy.'}
          </p>
        </section>

        {/* Section 10 */}
        <section className="space-y-2 border-t border-[#EBF7F5] pt-6">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '10. تواصل معنا' : '10. Contact Us'}
          </h2>
          <p>
            {isArabic
              ? 'إذا كانت لديك أي أسئلة حول سياسة الخصوصية هذه أو كيفية التعامل مع بياناتك الشخصية، أو إذا كنت ترغب في تقديم طلب وصول أو حذف للبيانات، يرجى التواصل معنا:'
              : 'If you have any questions about this Privacy Policy, how your personal data is handled, or would like to submit a data access or deletion request, please contact us:'}
          </p>
          <ul className="space-y-1 text-[#1D2766] font-medium">
            <li>
              {isArabic ? 'الموقع الإلكتروني: ' : 'Website: '}
              <a
                href="https://dummyticketksa.com"
                className="text-[#0F766E] hover:underline"
                dir="ltr"
              >
                https://dummyticketksa.com
              </a>
            </li>
            <li>
              {isArabic ? 'البريد الإلكتروني لدعم العملاء: ' : 'Customer Support Email: '}
              <a
                href="mailto:support@dummyticketksa.com"
                className="text-[#0F766E] hover:underline"
                dir="ltr"
              >
                support@dummyticketksa.com
              </a>
            </li>
          </ul>
        </section>
      </article>
    </div>
  );
}
