# الأون بيج: الحالة قبل شراء الدومين

آخر مراجعة: 22 ديسمبر 2026. مبني على `01-keyword-research.md` (Semrush، قاعدة أمريكا، عيّنة من حساب مجاني).

## 1. كل كلمة ليها صفحة واحدة

القاعدة: الكلمة الرئيسية ليها صفحة واحدة بس، عشان الصفحات ما تتنافسش مع بعض.

| الكلمة | البحث الشهري | الصعوبة | الصفحة | العنوان الحالي |
|---|---|---|---|---|
| cairo tours / cairo tour / tours in cairo | 720 / 170 / 170 | 33 إلى 35 | `/en` | Cairo tours: private pyramid and museum day tours |
| cairo day tours | 170 | 27 | `/en/tours` | Cairo day tours: private tours of Cairo and Giza |
| pyramids cairo tour / cairo egypt pyramid tours | 6,600 / 320 | 34 / 31 | `/en/cairo/pyramids-tours` | Pyramids tours from Cairo: Giza, Saqqara and Dahshur |
| grand egyptian museum tour | 480 | 11 | `/en/tours/giza-pyramids-grand-egyptian-museum-private-tour` | Pyramids and Grand Egyptian Museum tour from Cairo |
| day tours from cairo | 390 | 20 | `/en/cairo/day-trips` | Day tours from Cairo: private day trips |
| alexandria day tour from cairo | 140 | 16 | `/en/tours/alexandria-day-tour-from-cairo` | Alexandria day tour from Cairo |
| cairo tours packages | 260 | 31 | `/en/packages` | Cairo tour packages: private multi-day trips |
| grand egyptian museum (معلوماتي) | 14,800 | 57 | `/en/attractions/grand-egyptian-museum` + دليل المتحف | Grand Egyptian Museum: visitor guide and tours |
| cairo itinerary (غير مقاسة) | ؟ | ؟ | `/en/itineraries` | Cairo itinerary: 1, 2 and 3 days, day by day |

صفحة `/en/cairo` بقت مدخل عام للمدينة (Visit Cairo: tours, places to see and day trips) عشان ما تنافسش الرئيسية على "cairo tours".

العربي: مفيش أرقام بحث عربية لسه (الريسيرش قال إن كلمة «القاهرة» لوحدها مش مفيدة). العناوين العربية اتكتبت بالصيغ اللي الريسيرش رشّحها للبحث الأدق: «الأماكن السياحية في القاهرة»، «برنامج سياحي للقاهرة»، «باقات القاهرة السياحية»، «جولات القاهرة». دي تخمين مدروس لحد ما الأرقام تيجي.

## 2. اللي اتعمل في الكود

| العنصر | الحالة |
|---|---|
| عنوان الصفحة (title) | كل صفحة عنوانها بين 30 و60 حرف، والكلمة في أوله. اسم البراند بيتضاف لو فيه مكان. |
| الوصف (meta description) | بين 70 و160 حرف. بينتهي على جملة كاملة، ومفيش وصف مقطوع بـ«…». الجولات والباقات ليها وصف مكتوب مخصوص. |
| H1 والعناوين | H1 واحد في كل صفحة، ومفيش قفز في المستويات. الفحص بيوقّع البيلد لو حصل. |
| الروابط (URLs) | مبنية من مكان واحد، بلغة القسم، ومن غير تواريخ ولا أرقام. |
| canonical و hreflang | لكل صفحة canonical، و hreflang للعربي والإنجليزي و x-default، للصفحات المترجمة فعلا بس. |
| الروابط الداخلية | كل مقال بيلينك لجولة ولمقالات تانية وللخطط. كل جولة بتلينك لمعالمها وخرايطها ومقالاتها. كل معلم بيلينك لجولاته وخريطته. مسار التنقل (breadcrumb) في كل صفحة. |
| البيانات المنظمة | الرئيسية: WebSite + TravelAgency. الجولة: TouristTrip. خطة الزيارة: TouristTrip. المعلم: TouristAttraction بإحداثياته. المقال: Article بمصادره + FAQPage. الأسئلة: FAQPage. كل الصفحات: BreadcrumbList. معرّف الشركة واحد في كل الصفحات. |
| sitemap و robots و llms.txt | 6 ملفات sitemap، robots بيقفل الموقع لحد ما يتفتح للفهرسة، و llms.txt لمحركات الذكاء الاصطناعي. |
| صورة المشاركة | صورة لكل لغة + Twitter card. |
| السرعة | كل الصفحات العامة تحت 130 kB من JavaScript، والخرايط بتتحمّل عند الحاجة. |
| صفحات مش للفهرسة | البحث الداخلي noindex ومش في الـ sitemap. |
| فحص آلي | `pnpm audit:site` بعد كل بيلد: عنوان، وصف، H1، ترتيب العناوين، canonical، hreflang، روابط مكسورة، صورة المشاركة. |

## 3. اللي لسه، بالأولوية

1. **الصور.** مفيش ولا صورة في الصفحات العامة. ده أكبر نقص أون بيج: مفيش ظهور في بحث الصور، والصفحة أضعف في الإقناع. محتاج صور حقيقية بحقوق استخدام (من الشريك أو تصوير)، وكل صورة بنص بديل (alt) واسم ملف وصفي وحجم مضبوط.
2. **الأسعار والتقييمات.** من غير سعر مفيش Product/Offer في بيانات الجولة، يعني مفيش سعر ولا نجوم في نتيجة البحث. التقييمات لازم تبقى حقيقية.
3. **صفحة تذاكر ومواعيد المتحف الكبير** ("grand egyptian museum tickets": 2,900 بحث، صعوبة 34). محتاجة أسعار ومواعيد من المصدر الرسمي مع تاريخ التحديث. مش مكتوبة لأننا ما بنخترعش أرقام.
4. **جولة للمتحف الكبير لوحده.** الكلمة الأسهل في الريسيرش ("grand egyptian museum tour"، صعوبة 11) رايحة دلوقتي لجولة الأهرامات مع المتحف. بوكينج عليه جولة للمتحف لوحده. قرار منتج مع الشريك.
5. **ريسيرش الكلمات العربية** (السعودية والإمارات) وقواعد بريطانيا وألمانيا. رصيد Semrush خلص، فالعناوين العربية مبنية على ترشيح مش على أرقام.
6. **مراجعة المحتوى المسودة**: برامج الجولات ونصوصها والحقائق المعلّمة في المقالات، قبل ما جوجل يشوفها.
7. **صفحة المؤلف وصفحة «من نحن» الحقيقية** (اسم الشركة، الترخيص لو هيظهر، بيانات التواصل). دي إشارات الثقة (E-E-A-T) في موضوع سفر ودفع.
8. **الألماني والروسي.**

## 4. يوم شراء الدومين

1. حط الدومين في `NEXT_PUBLIC_SITE_URL` وافتح الفهرسة (`SITE_INDEXABLE=true`) بعد مراجعة المحتوى، مش قبلها.
2. تحويل 301 من النسخة من غير www للنسخة بـ www (أو العكس) ومن http لـ https.
3. Google Search Console و Bing Webmaster: توثيق الدومين وإرسال `/sitemap.xml`.
4. فحص عيّنة صفحات في Rich Results Test و PageSpeed على الدومين الحقيقي.
5. اسم البراند النهائي في مكان واحد في الكود، وصورة المشاركة بتتغير معاه.
6. قياس: Search Console كفاية للبداية. أي أداة تحليلات تانية لازم تتذكر في صفحة الخصوصية.
