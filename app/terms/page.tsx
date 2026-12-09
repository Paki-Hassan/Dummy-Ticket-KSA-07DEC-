'use client';

import { useLanguage } from '@/components/LanguageProvider';

export default function TermsPage() {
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
              ? 'الشروط والأحكام — Dummyticketksa.com'
              : 'Terms and Conditions — Dummyticketksa.com'}
          </h1>
          <p className="text-xs font-medium text-[#0F766E]">
            {isArabic ? 'آخر تحديث: 9 ديسمبر 2026' : 'Last Updated: December 9, 2026'}
          </p>
        </header>

        <p>
          {isArabic
            ? 'مرحباً بكم في Dummyticketksa.com ("الموقع" أو "نحن" أو "لنا"). بدخولك إلى موقعنا الإلكتروني أو تقديم طلب أو شراء أي خدمة من Dummyticketksa.com، فإنك ("المستخدم" أو "العميل" أو "أنت") تقر بأنك قد قرأت وفهمت ووافقت على الالتزام بهذه الشروط والأحكام ("الشروط"). إذا كنت لا توافق على أي جزء من هذه الشروط، يجب عليك عدم استخدام موقعنا أو خدماتنا.'
            : 'Welcome to Dummyticketksa.com ("Website," "we," "us," or "our"). By accessing our website, placing an order, or purchasing any service from Dummyticketksa.com, you ("User," "Customer," or "you") acknowledge that you have read, understood, and agreed to be bound by these Terms and Conditions ("Terms"). If you do not agree with any part of these Terms, you must not use our website or services.'}
        </p>

        {/* Section 1 */}
        <section className="space-y-3">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '1. طبيعة الخدمات' : '1. Nature of Services'}
          </h2>
          <div className="space-y-2">
            <p>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? '1.1 حجوزات الطيران والسفر القابلة للتحقق: '
                  : '1.1 Verifiable Flight & Travel Reservations: '}
              </strong>
              {isArabic
                ? 'يوفر موقع Dummyticketksa.com حجوزات طيران مؤقتة وقابلة للتحقق (تحتوي على رمز سجل اسم الراكب الحقيقي / PNR من شركة الطيران) ووثائق خط سير السفر ذات الصلة والمخصصة حصرياً لما يلي:'
                : 'Dummyticketksa.com provides temporary, verifiable flight reservations (containing an authentic airline Passenger Name Record / PNR code) and related travel itinerary documentation intended strictly for:'}
            </p>
            <ul className="list-disc ps-5 space-y-1">
              <li>
                {isArabic
                  ? 'طلبات التأشيرة (السفارات، القنصليات، مراكز VFS، BLS، وغيرها)؛'
                  : 'Visa applications (embassies, consulates, VFS, BLS, etc.);'}
              </li>
              <li>
                {isArabic
                  ? 'إثبات السفر المتواصل أو العودة لمتطلبات الجوازات وإجراءات صعود الطائرة؛'
                  : 'Proof of onward or return travel for immigration and airline check-in requirements;'}
              </li>
              <li>
                {isArabic
                  ? 'تجديد جواز السفر، أو موافقات الإجازات، أو التخطيط المشروع للسفر.'
                  : 'Passport renewal, leave approvals, or legitimate travel planning.'}
              </li>
            </ul>
          </div>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic
                ? '1.2 ليست تذكرة تجارية مدفوعة مؤكدة: '
                : '1.2 Not a Confirmed Paid Commercial Ticket: '}
            </strong>
            {isArabic
              ? 'أنت تقر وتوافق صراحةً على أن حجز الطيران ("التذكرة الوهمية") هو حجز معلق مؤقت وليس مقعد طيران تجارياً مدفوعاً بالكامل ومصدراً للسفر الجوي الفعلي. لا تحاول الصعود إلى طائرة أو السفر باستخدام حجز مؤقت ما لم تقم بدفع كامل قيمة التذكرة بشكل منفصل مباشرةً لشركة الطيران أو لوكيل إصدار تذاكر معتمد.'
              : 'You explicitly acknowledge and agree that a flight reservation ("dummy ticket") is a temporary booking hold and not a fully paid, ticketed commercial airline seat for actual air travel. Do not attempt to board a flight or travel using a temporary reservation unless you have separately paid the full airfare directly to the airline or an authorized ticketing agent.'}
          </p>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic ? '1.3 نافذة الصلاحية المؤقتة: ' : '1.3 Temporary Validity Window: '}
            </strong>
            {isArabic
              ? 'تُعد رموز PNR الخاصة بشركات الطيران حجوزات مؤقتة محتجزة عبر أنظمة حجوزات الطيران وتنتهي صلاحيتها تلقائياً بعد فترة صلاحية محدودة (عادةً من 48 ساعة إلى 14 يوماً، حسب قواعد شركة الطيران والخيار المحدد عند الدفع). لا يتحكم موقع Dummyticketksa.com في جداول تحرير أنظمة شركات الطيران بمجرد انقضاء نافذة الصلاحية المضمونة.'
              : 'Airline PNRs are temporary reservations held via airline reservation systems and automatically expire after a limited validity period (typically 48 hours to 14 days, depending on airline rules and the option selected at checkout). Dummyticketksa.com does not control airline system release schedules once the guaranteed validity window has passed.'}
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '2. الأهلية ومسؤوليات المستخدم' : '2. Eligibility and User Responsibilities'}
          </h2>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic ? '2.1 شرط العمر: ' : '2.1 Age Requirement: '}
            </strong>
            {isArabic
              ? 'يجب أن لا يقل عمرك عن 18 عاماً وأن تكون مؤهلاً قانونياً لإبرام اتفاقيات ملزمة لاستخدام هذا الموقع.'
              : 'You must be at least 18 years old and legally capable of entering into binding agreements to use this Website.'}
          </p>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic ? '2.2 دقة المعلومات: ' : '2.2 Accuracy of Information: '}
            </strong>
            {isArabic
              ? 'أنت المسؤول وحدك عن التأكد من أن جميع المعلومات المقدمة أثناء الدفع — بما في ذلك الأسماء الكاملة للمسافرين (مطابقة لجواز السفر تماماً)، وبيانات الجواز، وتواريخ السفر، والمسارات، وعنوان البريد الإلكتروني، ورقم الهاتف/واتساب — كاملة ودقيقة. لا يتحمل موقع Dummyticketksa.com أي مسؤولية عن الأخطاء أو التأخيرات أو الطلبات المرفوضة الناتجة عن بيانات غير دقيقة قدمتها.'
              : 'You are solely responsible for ensuring that all information submitted during checkout—including passenger full names (matching the passport exactly), passport details, travel dates, routes, email address, and phone/WhatsApp number—is complete and accurate. Dummyticketksa.com is not liable for errors, delays, or rejected applications resulting from inaccurate details provided by you.'}
          </p>
          <div className="space-y-2">
            <p>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? '2.3 الاستخدام القانوني والأنشطة المحظورة: '
                  : '2.3 Lawful Use & Prohibited Activities: '}
              </strong>
              {isArabic
                ? 'توافق على استخدام خدماتنا لأغراض قانونية بحتة، ويُحظر عليك:'
                : 'You agree to use our services strictly for lawful purposes. You must not:'}
            </p>
            <ul className="list-disc ps-5 space-y-1">
              <li>
                {isArabic
                  ? 'تعديل أو تزوير أو العبث بأي ملف PDF أو مستند حجز صادر عنا؛'
                  : 'Alter, forge, or tamper with any PDF or reservation document issued by us;'}
              </li>
              <li>
                {isArabic
                  ? 'إعادة بيع أو توزيع أو استغلال حجوزاتنا تجارياً دون موافقة خطية مسبقة؛'
                  : 'Resell, redistribute, or commercially exploit our reservations without prior written authorization;'}
              </li>
              <li>
                {isArabic
                  ? 'استخدام بيانات دفع مسروقة، أو تقديم طلبات استرداد مالي احتيالية (chargebacks)، أو انتهاك أي قوانين أو لوائح عقوبات سارية.'
                  : 'Use stolen payment credentials, initiate fraudulent chargebacks, or violate any applicable laws or sanctions regulations.'}
              </li>
            </ul>
          </div>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '3. معالجة الطلبات والتسليم' : '3. Order Processing and Delivery'}
          </h2>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic ? '3.1 الإطار الزمني للتسليم: ' : '3.1 Delivery Timeframe: '}
            </strong>
            {isArabic
              ? 'بعد تأكيد الدفع بنجاح، تتم عادةً معالجة الطلبات وتسليمها إلكترونياً عبر البريد الإلكتروني (و/أو واتساب، إن وُجد) خلال بضع دقائق وبحد أقصى 30 دقيقة.'
              : "Upon successful payment confirmation, orders are typically processed and delivered electronically via email (and/or WhatsApp, if provided) within a few minutes up to a maximum of 30 minutes."}
          </p>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic
                ? '3.2 القوة القاهرة والتأخيرات التقنية: '
                : '3.2 Force Majeure & Technical Delays: '}
            </strong>
            {isArabic
              ? 'على الرغم من أن 30 دقيقة هي الحد الأقصى القياسي للتسليم لدينا، فقد تحدث أحياناً تأخيرات بسبب صيانة نظام التوزيع العالمي لشركات الطيران (GDS)، أو انقطاعات الأنظمة المجدولة، أو عدم اكتمال بيانات العميل. وفي مثل هذه الحالات، سيقوم فريق الدعم لدينا بإبلاغك فوراً.'
              : 'While 30 minutes is our standard maximum turnaround, occasional delays may occur due to airline Global Distribution System (GDS) maintenance, scheduled system outages, or incomplete customer information. In such cases, our support team will notify you promptly.'}
          </p>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic ? '3.3 التحقق من الحجز: ' : '3.3 Verification: '}
            </strong>
            {isArabic
              ? 'يُنصح العملاء بالتحقق من رمز PNR الخاص بهم مباشرة عبر الموقع الرسمي لشركة الطيران المعنية ("إدارة الحجز") فور الاستلام وقبل حضور أي موعد تأشيرة أو إجراءات السفر في المطار.'
              : 'Customers are advised to verify their PNR directly on the respective airline\'s official website ("Manage My Booking") upon receipt and prior to attending any visa appointment or airport check-in.'}
          </p>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '4. الأسعار والمدفوعات والعملات' : '4. Pricing, Payments, and Currencies'}
          </h2>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic ? '4.1 الأسعار والعملة: ' : '4.1 Pricing & Currency: '}
            </strong>
            {isArabic
              ? 'تُعرض جميع رسوم الخدمة بوضوح على موقع Dummyticketksa.com قبل الدفع، بشكل أساسي بالريال السعودي (SAR) و/أو عملات العرض المدعومة الأخرى. وتوافق على سداد المبلغ الإجمالي الظاهر عند إتمام الطلب، بما في ذلك أي رسوم معاملات أو بوابات دفع مطبقة.'
              : 'All service fees are displayed clearly on Dummyticketksa.com prior to checkout, primarily in Saudi Riyals (SAR) and/or other supported display currencies. You agree to pay the full amount shown at checkout, including any applicable transaction or gateway fees.'}
          </p>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic ? '4.2 طرق الدفع المقبولة: ' : '4.2 Accepted Payment Methods: '}
            </strong>
            {isArabic
              ? 'نقبل المدفوعات عبر مزودي بوابات الدفع المعتمدين من الأطراف الثالثة، والتي قد تشمل بوابات الدفع بالعملات الرقمية، والمحافظ الرقمية، ومزودي البطاقات والدفع الإلكتروني المدعومين، وفقاً لما يظهر عند إتمام الطلب.'
              : 'We accept payments through authorized third-party payment processors, which may include cryptocurrency payment gateways, digital wallets, and supported card/online payment providers, as displayed at checkout.'}
          </p>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic ? '4.3 أمان الدفع والامتثال: ' : '4.3 Payment Security & Compliance: '}
            </strong>
            {isArabic
              ? 'لا يحتفظ موقع Dummyticketksa.com بتفاصيل بطاقتك الائتمانية/الخصم الكاملة أو مفاتيح المحفظة الخاصة. وتتم معالجة جميع المعاملات بأمان عبر بوابات دفع مشفرة تابعة لأطراف ثالثة. وتقر بأنك المالك المخول لوسيلة الدفع أو المحفظة المستخدمة.'
              : 'Dummyticketksa.com does not store your full credit/debit card details or private wallet keys. All transactions are processed securely through encrypted third-party payment gateways. You represent that you are the authorized holder of the payment method or wallet used.'}
          </p>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic
                ? '4.4 العقوبات والولايات القضائية المقيدة: '
                : '4.4 Sanctions & Restricted Jurisdictions: '}
            </strong>
            {isArabic
              ? 'امتثالاً للوائح المالية ولوائح بوابات الدفع الدولية، لا نعالج المعاملات ولا نقدم الخدمات للأفراد أو الكيانات أو الولايات القضائية الخاضعة لعقوبات تجارية سارية (بما في ذلك قوائم OFAC ولوائح العقوبات الخليجية والدولية ذات الصلة).'
              : 'In compliance with international financial and payment gateway regulations, we do not process transactions or provide services to individuals, entities, or jurisdictions subject to applicable trade sanctions (including OFAC and relevant GCC/international sanctions lists).'}
          </p>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic ? '4.5 سجلات المعاملات: ' : '4.5 Transaction Records: '}
            </strong>
            {isArabic
              ? 'يُنصح العملاء بالاحتفاظ بنسخة من إيصال الدفع، وتأكيد الطلب، وهذه الشروط والأحكام لسجلاتهم.'
              : 'Customers are advised to retain a copy of their payment receipt, order confirmation, and these Terms and Conditions for their records.'}
          </p>
        </section>

        {/* Section 5 */}
        <section className="space-y-3">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic
              ? '5. سياسة عدم الاسترداد والتعديل الصارمة'
              : '5. Strict No-Refund and Modification Policy'}
          </h2>
          <div className="space-y-2">
            <p>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? '5.1 عدم الاسترداد بعد الإصدار: '
                  : '5.1 No Refunds After Generation: '}
              </strong>
              {isArabic
                ? 'نظراً للطبيعة الفورية والآلية والرقمية لإصدار حجوزات الطيران الحية، تُعد جميع المبيعات نهائية بمجرد معالجة طلبك وإصدار رمز PNR/المستند. ولا نصدر أي مبالغ مستردة في الحالات التالية:'
                : 'Due to the immediate, automated, and digital nature of generating live airline reservations, all sales are final once your order has been processed and the PNR/document has been generated. We do not issue refunds for:'}
            </p>
            <ul className="list-disc ps-5 space-y-1">
              <li>
                {isArabic
                  ? 'رفض التأشيرة أو تأخر السفارة؛'
                  : 'Visa rejection, refusal, or embassy delays;'}
              </li>
              <li>
                {isArabic
                  ? 'إعادة جدولة أو إلغاء مواعيد التأشيرة؛'
                  : 'Rescheduled or canceled visa appointments;'}
              </li>
              <li>
                {isArabic
                  ? 'التغييرات في خطط السفر الشخصية أو العدول عن الرغبة؛'
                  : 'Changes in personal travel plans or change of mind;'}
              </li>
              <li>
                {isArabic
                  ? 'تقديم أسماء مسافرين أو تواريخ أو مسارات غير صحيحة من قبل العميل؛'
                  : 'Incorrect passenger names, dates, or routes submitted by the customer;'}
              </li>
              <li>
                {isArabic
                  ? 'انتهاء صلاحية رمز PNR بعد انقضاء نافذة الصلاحية المحددة.'
                  : 'Expiration of the PNR after the stated validity window has elapsed.'}
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <p>
              <strong className="text-[#1D2766]">
                {isArabic
                  ? '5.2 الاستثناءات (الحالات المؤهلة للاسترداد): '
                  : '5.2 Exceptions (Eligible Refunds): '}
              </strong>
              {isArabic
                ? 'يُصدر استرداد كامل للمبلغ فقط في الحالتين التاليتين:'
                : 'A full refund will only be issued if:'}
            </p>
            <ul className="list-disc ps-5 space-y-1">
              <li>
                <strong className="text-[#1D2766]">
                  {isArabic ? 'تعذر الخدمة: ' : 'Service Failure: '}
                </strong>
                {isArabic
                  ? 'إذا فشل موقع Dummyticketksa.com في إصدار وتسليم حجزك خلال إطار زمني معقول بعد انقضاء نافذة التسليم البالغة 30 دقيقة بسبب عطل تقني من جانبنا؛ أو'
                  : 'Dummyticketksa.com fails to generate and deliver your reservation within a reasonable timeframe after our 30-minute delivery window due to a technical failure on our end; or'}
              </li>
              <li>
                <strong className="text-[#1D2766]">
                  {isArabic ? 'الخصم المكرر: ' : 'Duplicate Charge: '}
                </strong>
                {isArabic
                  ? 'إذا تم خصم المبلغ منك عدة مرات لنفس الطلب بالضبط بسبب خطأ في بوابة الدفع أو عطل تقني.'
                  : 'You were charged multiple times for the exact same order due to a payment gateway or technical error.'}
              </li>
            </ul>
          </div>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic ? '5.3 تعديلات الطلب: ' : '5.3 Order Modifications: '}
            </strong>
            {isArabic
              ? 'نظراً لتنفيذ الطلبات خلال دقائق، لا يمكن ضمان طلبات التعديل بمجرد بدء المعالجة. إذا لاحظت خطأً مطبعياً فور الطلب، تواصل فوراً مع support@dummyticketksa.com؛ وإذا لم يكن قد تم إصدار رمز PNR بعد، فسنقوم بتحديثه دون أي تكلفة إضافية. قد تتطلب التغييرات المطلوبة بعد الإصدار تقديم طلب جديد.'
              : 'Because orders are fulfilled within minutes, modification requests cannot be guaranteed once processing begins. If you spot a typo immediately after ordering, contact support@dummyticketksa.com right away; if the PNR has not yet been issued, we will update it at no extra cost. Changes requested after issuance may require placing a new order.'}
          </p>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic ? '5.4 طريقة الاسترداد والمدة الزمنية: ' : '5.4 Refund Method & Timeline: '}
            </strong>
            {isArabic
              ? 'تُعاد المبالغ المستردة المعتمدة بموجب القسم 5.2 حصرياً إلى وسيلة الدفع الأصلية المستخدمة عند الدفع خلال 7 إلى 14 يوم عمل (حسب مزود الدفع أو الشبكة). وبالنسبة للمدفوعات بالعملات الرقمية، تُعالج عمليات الاسترداد المعتمدة وفقاً لقواعد شبكة مزود الدفع الرقمي وأسعار الصرف، مطروحاً منها رسوم شبكة البلوكتشين غير القابلة للاسترداد.'
              : 'Approved refunds under Section 5.2 are returned exclusively to the original payment method used at checkout within 7 to 14 business days (depending on your payment provider or network). For cryptocurrency payments, approved refunds are processed in accordance with the crypto payment processor\'s network and exchange-rate rules, minus non-refundable blockchain network fees.'}
          </p>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic
                ? '5.5 طلبات الاسترداد العكسي والنزاعات: '
                : '5.5 Chargebacks & Payment Disputes: '}
            </strong>
            {isArabic
              ? 'يُعد بدء طلب استرداد عكسي (chargeback) أو نزاع دفع غير مبرر بعد تسليم رمز PNR صالح وقابل للتحقق إخلالاً بهذه الشروط. ونحتفظ بالحق في تقديم سجلات التسليم، والطوابع الزمنية للتحقق من PNR، وسجلات عنوان IP، وهذه الشروط المقبولة إلى معالج الدفع للاعتراض على النزاعات غير الصالحة وحظر الحساب المرتبط بشكل دائم.'
              : 'Initiating an unjustified chargeback or payment dispute after a valid, verifiable PNR has been delivered constitutes a breach of these Terms. We reserve the right to submit delivery logs, PNR verification timestamps, IP records, and these accepted Terms to the payment processor to contest invalid disputes and permanently ban the associated account.'}
          </p>
        </section>

        {/* Section 6 */}
        <section className="space-y-3">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic
              ? '6. عدم ضمان الموافقة على التأشيرة وتحديد المسؤولية'
              : '6. No Guarantee of Visa Approval & Limitation of Liability'}
          </h2>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic ? '6.1 تقدير سلطات الهجرة: ' : '6.1 Immigration Discretion: '}
            </strong>
            {isArabic
              ? 'تخضع قرارات إصدار التأشيرات والدخول الحدودي حصرياً لتقدير السفارات والقنصليات ومراكز التأشيرات وسلطات الهجرة. ولا يقدم موقع Dummyticketksa.com أي ضمان بأن استخدام حجزنا سيؤدي إلى الموافقة على التأشيرة أو تصريح الدخول.'
              : 'Visa issuance and border entry decisions rest solely with embassies, consulates, visa centers, and immigration authorities. Dummyticketksa.com makes no guarantee that using our reservation will result in visa approval or entry clearance.'}
          </p>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic ? '6.2 تحديد المسؤولية: ' : '6.2 Limitation of Liability: '}
            </strong>
            {isArabic
              ? 'إلى أقصى حد يسمح به القانون المعمول به، لا يتحمل موقع Dummyticketksa.com ومشغلوه والشركات التابعة له وشركاؤه المسؤولية عن أي أضرار غير مباشرة أو عرضية أو خاصة أو تبعية أو عقابية — بما في ذلك رفض التأشيرات، أو فوات الرحلات، أو خسارة حجوزات الفنادق، أو الخسائر المالية — الناشئة عن استخدامك لموقعنا أو خدماتنا. ولن تتجاوز مسؤوليتنا الإجمالية الكلية عن أي مطالبة الرسوم الدقيقة التي دفعتها للطلب المحدد موضوع المطالبة.'
              : 'To the maximum extent permitted by applicable law, Dummyticketksa.com, its operators, affiliates, and partners shall not be liable for any indirect, incidental, special, consequential, or punitive damages—including visa denials, missed flights, lost hotel bookings, or financial losses—arising from your use of our website or services. Our total aggregate liability for any claim shall not exceed the exact fee paid by you for the specific order giving rise to the claim.'}
          </p>
        </section>

        {/* Section 7 */}
        <section className="space-y-2">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '7. الملكية الفكرية' : '7. Intellectual Property'}
          </h2>
          <p>
            {isArabic
              ? 'جميع المحتويات على Dummyticketksa.com — بما في ذلك النصوص والشعارات والرسومات وتصميم الموقع والبرمجيات وسير العمل — هي ملكية حصرية لموقع Dummyticketksa.com أو مرخصيه ومحمية بموجب قوانين الملكية الفكرية المعمول بها. ويُمنح لك ترخيص محدود وغير حصري وغير قابل للتحويل لاستخدام مستند الحجز المسلم حصرياً لوثائق السفر/التأشيرة الشخصية الخاصة بك.'
              : 'All content on Dummyticketksa.com—including text, logos, graphics, website design, software, and workflows—is the exclusive property of Dummyticketksa.com or its licensors and is protected by applicable intellectual property laws. You are granted a limited, non-exclusive, non-transferable license to use the delivered reservation document solely for your personal travel/visa documentation.'}
          </p>
        </section>

        {/* Section 8 */}
        <section className="space-y-2">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '8. التعويض' : '8. Indemnification'}
          </h2>
          <p>
            {isArabic
              ? 'توافق على تعويض موقع Dummyticketksa.com ومشغليه والشركات التابعة له ووكلائه ومزودي خدماته والدفاع عنهم وإبراء ذمتهم من أي مطالبات أو التزامات أو أضرار أو خسائر أو مصاريف قانونية تنشأ عن إخلالك بهذه الشروط، أو إساءة استخدام خدماتنا، أو تقديم معلومات كاذبة، أو انتهاك أي قانون أو حقوق أطراف ثالثة.'
              : 'You agree to indemnify, defend, and hold harmless Dummyticketksa.com, its operators, affiliates, agents, and service providers from and against any claims, liabilities, damages, losses, or legal expenses arising out of your breach of these Terms, misuse of our services, submission of false information, or violation of any law or third-party rights.'}
          </p>
        </section>

        {/* Section 9 */}
        <section className="space-y-2">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '9. التعديلات على الشروط والخدمات' : '9. Modifications to Terms and Services'}
          </h2>
          <p>
            {isArabic
              ? 'نحتفظ بالحق في تحديث أو تعديل أو استبدال أي جزء من هذه الشروط والأحكام في أي وقت عن طريق نشر النسخة المراجعة على موقع Dummyticketksa.com مع تحديث تاريخ "آخر تحديث". ويشكل استمرار استخدام الموقع بعد نشر التغييرات قبولاً بالشروط المحدثة.'
              : 'We reserve the right to update, modify, or replace any part of these Terms and Conditions at any time by posting the revised version on Dummyticketksa.com with an updated "Last Updated" date. Continued use of the Website after changes are posted constitutes acceptance of the updated Terms.'}
          </p>
        </section>

        {/* Section 10 */}
        <section className="space-y-2">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic
              ? '10. القانون الحاكم وتسوية النزاعات'
              : '10. Governing Law and Dispute Resolution'}
          </h2>
          <p>
            <strong className="text-[#1D2766]">
              {isArabic ? '10.1 تسوية النزاعات: ' : '10.1 Dispute Resolution: '}
            </strong>
            {isArabic
              ? 'في حال نشوء أي نزاع ينتج عن هذه الشروط أو خدماتنا أو يتعلق بها، يتفق الطرفان على محاولة التوصل أولاً إلى تسوية ودية عبر التواصل مع support@dummyticketksa.com. وإذا لم يُحل النزاع خلال 30 يوماً، تُحسم أي مطالبة عن طريق التحكيم الإلكتروني الملزم وفقاً لقواعد التحكيم التجاري المعترف بها دولياً.'
              : 'In the event of any dispute arising out of or relating to these Terms or our services, both parties agree to first attempt an amicable resolution by contacting support@dummyticketksa.com. If unresolved within 30 days, any claim shall be resolved through binding online arbitration in accordance with internationally recognized commercial arbitration rules.'}
          </p>
        </section>

        {/* Section 11 */}
        <section className="space-y-2 border-t border-[#EBF7F5] pt-6">
          <h2 className="font-display font-bold text-lg text-[#1D2766]">
            {isArabic ? '11. معلومات الاتصال' : '11. Contact Information'}
          </h2>
          <p>
            {isArabic
              ? 'لاستفسارات الطلبات، أو التصحيحات العاجلة، أو طلبات الدعم، يرجى التواصل معنا:'
              : 'For order inquiries, urgent corrections, or support requests, please contact us:'}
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
