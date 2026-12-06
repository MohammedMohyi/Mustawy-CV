/* NEXORA — language (EN/AR + RTL) and theme (light/dark) layer.
   Purely presentational: it never touches app logic, storage keys used by the
   builder/matcher, exports, or the CV document itself.                        */
(function () {
  'use strict';
  var KEY_LANG = 'nexora_lang', KEY_THEME = 'nexora_theme';
  var root = document.documentElement;
  var lang = root.getAttribute('lang') === 'ar' ? 'ar' : 'en';

  /* ------------------------------------------------------------------ *
   *  Arabic dictionary (exact text -> Arabic). Keys are whitespace-
   *  collapsed English strings exactly as they appear in the interface.
   * ------------------------------------------------------------------ */
  var AR = {
    /* navigation & shared */
    'Product': 'المنتج', 'Explore': 'استكشف', 'Free for MUST students': 'مجاني لطلاب MUST', 'Free CV builder for MUST students': 'منشئ سيرة ذاتية مجاني لطلاب MUST', 'More Than Possibilities.': 'أكثر من مجرد إمكانيات.',
    'Why NEXORA': 'لماذا NEXORA', 'Features': 'المزايا', 'How it works': 'كيف يعمل', 'Score breakdown': 'تفاصيل التقييم', 'Matching skills': 'المهارات المطابقة', 'Parsing check': 'فحص القراءة', 'Pass': 'ناجح', 'Strong match': 'مطابقة قوية',
    'Skills': 'المهارات', 'Keywords': 'الكلمات المفتاحية', 'Role words': 'كلمات الوظيفة', 'Layout': 'التخطيط', 'Headings': 'العناوين', 'Fonts': 'الخطوط', 'Text': 'النص', 'Contact info': 'بيانات التواصل', 'OUT OF 100': 'من 100',
    'Clear': 'واضح', 'Standard': 'قياسي', 'Readable': 'مقروء', 'Selectable': 'قابل للتحديد', 'Found': 'موجودة', 'No sign-up': 'بدون تسجيل', '100% free': 'مجاني 100%', 'PDF & Word download': 'تحميل PDF وWord',
    'Ready in minutes': 'جاهز في دقائق', 'Clean, readable layout': 'تخطيط نظيف ومقروء', 'PDF or Word': 'PDF أو Word', 'Private by design': 'خصوصية بالتصميم', 'Auto-save': 'حفظ تلقائي',
    'Your CV already covers most of what this job asks for.': 'سيرتك تغطي معظم ما تطلبه هذه الوظيفة.',
    'Accounts needed': 'حسابات مطلوبة', 'Export formats': 'صيغ التصدير', 'Readable by software': 'مقروءة للأنظمة الآلية', 'Your CV is built and saved in your own browser. We never upload it.': 'تُنشأ سيرتك وتُحفظ في متصفحك أنت. لا نرفعها أبدًا.', 'No sign-up, no email, no password. Open the page and start.': 'بدون تسجيل أو بريد أو كلمة مرور. افتح الصفحة وابدأ.', 'A clean single-column layout with standard headings that applicant systems can parse.': 'تخطيط نظيف بعمود واحد وعناوين قياسية تستطيع أنظمة التوظيف قراءتها.', 'Download a print-ready PDF or an editable Word file whenever you want.': 'حمّل ملف PDF جاهزًا للطباعة أو ملف Word قابلًا للتعديل وقتما تشاء.', 'ATS': 'ATS', '100%': '100%',
    'Home': 'الرئيسية', 'Build Your CV': 'أنشئ سيرتك الذاتية', 'Job Matcher': 'مطابقة الوظائف', 'Games': 'الألعاب',
    'NEXORA home': 'NEXORA — الرئيسية', 'Open menu': 'فتح القائمة', 'Main': 'التنقل الرئيسي', 'Footer': 'التذييل', 'Site': 'الموقع',
    'More Than Possibilities.': 'أكثر من مجرد إمكانيات.',
    'Free CV builder for MUST students': 'منشئ سير ذاتية مجاني لطلاب MUST',
    'Switch language': 'تغيير اللغة', 'Switch theme': 'تغيير المظهر', 'Light theme': 'المظهر الفاتح', 'Dark theme': 'المظهر الداكن',
    /* home */
    'Free for MUST students': 'مجاني لطلاب MUST',
    'Build a CV that gets you': 'أنشئ سيرة ذاتية',
    'past the bots': 'تتخطى أنظمة الفرز الآلي',
    'and into the interview.': 'وتوصلك إلى المقابلة.',
    'NEXORA helps students create clean, professional, ATS-friendly CVs for internship applications. Fill in your details, watch it update live, and download in minutes.': 'تساعد NEXORA الطلاب على إنشاء سير ذاتية أنيقة ومهنية ومتوافقة مع أنظمة ATS لطلبات التدريب. أدخل بياناتك، وشاهدها تتحدث مباشرة، ثم حمّلها في دقائق.',
    'No sign-up': 'بدون تسجيل', 'PDF & Word download': 'تحميل PDF وWord', '100% free': 'مجاني 100%',
    'ATS-friendly': 'متوافقة مع ATS', 'Clean, readable layout': 'تصميم نظيف وسهل القراءة', 'Ready in minutes': 'جاهزة في دقائق', 'PDF or Word': 'PDF أو Word',
    'Why NEXORA': 'لماذا NEXORA',
    'Everything a first-time applicant needs': 'كل ما يحتاجه المتقدم لأول مرة',
    'No design skills, no templates to fight with. Just a clear structure that recruiters and software can both read.': 'لا حاجة لمهارات تصميم ولا لقوالب معقدة. فقط هيكل واضح يقرؤه مسؤولو التوظيف والبرامج على حد سواء.',
    'Fast and simple': 'سريع وبسيط',
    'Fill in guided sections and see your CV update live. Most students finish a solid first draft in minutes.': 'املأ الأقسام الإرشادية وشاهد سيرتك تتحدث مباشرة. ينهي معظم الطلاب مسودة قوية في دقائق.',
    'Built for internships': 'مصممة للتدريب',
    'Dedicated spots for objective, coursework, activities, availability and projects, so a short history still looks strong.': 'أماكن مخصصة للهدف والمواد الدراسية والأنشطة والتوفر والمشاريع، ليبدو سجلك القصير قويًا.',
    'Professional by default': 'احترافية تلقائيًا',
    'A clean single-column layout with six font styles to choose from. It always looks polished, never cluttered.': 'تخطيط نظيف بعمود واحد مع ستة أنماط خطوط للاختيار. تبدو دائمًا أنيقة وغير مزدحمة.',
    'ATS-friendly by design': 'متوافقة مع ATS بالتصميم',
    'Applicant tracking systems can actually read your CV': 'أنظمة تتبع المتقدمين تستطيع فعلًا قراءة سيرتك الذاتية',
    'Many companies filter applications with software before a human ever sees them. Fancy columns, icons and graphics can confuse it. NEXORA keeps things simple on purpose.': 'تُصفّي شركات كثيرة الطلبات ببرامج قبل أن يراها أي إنسان، وقد تربكها الأعمدة المزخرفة والأيقونات والرسومات. لذلك تُبقي NEXORA الأمور بسيطة عن قصد.',
    'Single-column layout': 'تخطيط بعمود واحد', 'that parses in the right reading order': 'يُقرأ بالترتيب الصحيح',
    'Standard section headings': 'عناوين أقسام قياسية', 'like Education, Experience and Skills': 'مثل التعليم والخبرات والمهارات',
    'Real, selectable text': 'نص حقيقي قابل للتحديد', 'with no images, tables or hidden graphics': 'بلا صور أو جداول أو رسومات مخفية',
    'Clean fonts and plain bullets': 'خطوط نظيفة ونقاط بسيطة', 'that stay readable everywhere': 'تبقى مقروءة في كل مكان',
    'Parsing check': 'فحص القراءة', 'Pass': 'ناجح', 'Layout': 'التخطيط', 'Clear': 'واضح', 'Headings': 'العناوين', 'Standard': 'قياسي',
    'Text': 'النص', 'Selectable': 'قابل للتحديد', 'Fonts': 'الخطوط', 'Readable': 'مقروءة', 'Contact info': 'بيانات التواصل', 'Found': 'موجودة',
    'Features': 'المزايا', 'A quick look at what you get': 'نظرة سريعة على ما تحصل عليه',
    'Live preview': 'معاينة مباشرة', 'Your CV updates as you type, so you always see the final result.': 'تتحدث سيرتك أثناء الكتابة، فترى النتيجة النهائية دائمًا.',
    'Font styles': 'أنماط الخطوط', 'Pick from six font styles and see the change instantly.': 'اختر من ستة أنماط خطوط وشاهد التغيير فورًا.',
    'PDF and Word export': 'تصدير PDF وWord', 'Download a print-ready PDF or an editable Word file in one click.': 'حمّل ملف PDF جاهزًا للطباعة أو ملف Word قابلًا للتعديل بنقرة واحدة.',
    'Compare your CV against a job and see how well you fit.': 'قارن سيرتك بوظيفة واكتشف مدى توافقك معها.',
    'Smart CV Assistant': 'مساعد السيرة الذكي', 'Live tips on wording, length and missing sections, plus a completion checklist.': 'نصائح مباشرة حول الصياغة والطول والأقسام الناقصة، مع قائمة تحقق للإكمال.',
    'Works on any device': 'يعمل على أي جهاز', 'Edit on your phone with Editor and Preview tabs, or on a big screen.': 'عدّل من هاتفك عبر تبويبي المحرر والمعاينة، أو من شاشة كبيرة.',
    'Private by design': 'خصوصية بالتصميم', 'Your details stay in your browser while you build your CV.': 'تبقى بياناتك في متصفحك أثناء إنشاء سيرتك.',
    'Auto-save': 'حفظ تلقائي', 'Your progress is saved in your browser, so you can pick up where you left off.': 'يُحفظ تقدمك في متصفحك لتتابع من حيث توقفت.',
    'How it works': 'كيف يعمل', 'From blank page to applied in three steps': 'من صفحة فارغة إلى التقديم في ثلاث خطوات',
    'Build your CV': 'أنشئ سيرتك الذاتية', 'Add your education, projects, skills and experience. Choose a font you like.': 'أضف تعليمك ومشاريعك ومهاراتك وخبراتك، واختر الخط الذي يعجبك.',
    'Download it': 'حمّلها', 'Save a PDF or Word file that is clean, consistent and ATS-friendly.': 'احفظ ملف PDF أو Word نظيفًا ومتسقًا ومتوافقًا مع ATS.',
    'Match it to jobs': 'طابقها مع الوظائف', 'Use the Job Matcher to see which roles fit your CV and what to improve.': 'استخدم مطابقة الوظائف لمعرفة الأدوار المناسبة لسيرتك وما يجب تحسينه.',
    'Ready to land your internship?': 'جاهز للحصول على تدريبك؟', 'Create your CV now, then find out how well it matches the roles you want.': 'أنشئ سيرتك الآن، ثم اكتشف مدى توافقها مع الأدوار التي تريدها.',
    /* builder */
    'Built for students applying to internships. Fill in each section — your CV updates live on the right.': 'مصمم للطلاب المتقدمين للتدريب. املأ كل قسم — وستتحدث سيرتك مباشرة في الجهة المقابلة.',
    'CV completeness': 'اكتمال السيرة', 'Start with your full name': 'ابدأ باسمك الكامل',
    'What’s missing?': 'ما الناقص؟', 'Everything is filled in': 'كل شيء مكتمل',
    'Full name': 'الاسم الكامل', 'Email': 'البريد الإلكتروني', 'Phone number': 'رقم الهاتف', 'Education': 'التعليم', 'Objective': 'الهدف',
    'Skills': 'المهارات', 'A project or experience': 'مشروع أو خبرة', 'Field of study or target role': 'مجال الدراسة أو الدور المستهدف',
    'Live tips based on what you have written. Click a tip to jump to that field.': 'نصائح مباشرة بناءً على ما كتبته. انقر على أي نصيحة للانتقال إلى الحقل.',
    'Font': 'الخط', 'Choose how your CV looks — this changes the document only, not this form.': 'اختر شكل سيرتك — هذا يغيّر المستند فقط وليس هذا النموذج.',
    'Classic': 'كلاسيكي', 'Modern': 'عصري', 'Traditional': 'تقليدي', 'Minimal': 'بسيط', 'Elegant': 'أنيق', 'Editorial': 'تحريري',
    'Header': 'الترويسة', 'Full Name': 'الاسم الكامل', 'Field of Study / Target Role': 'مجال الدراسة / الدور المستهدف',
    'Phone': 'الهاتف', 'Location': 'الموقع', 'LinkedIn': 'LinkedIn', 'GitHub': 'GitHub', 'Available From': 'متاح اعتبارًا من', 'Availability / Duration': 'التوفر / المدة',
    'What internship are you looking for, and what do you bring?': 'ما التدريب الذي تبحث عنه، وماذا تقدّم؟',
    'Degree / Program': 'الدرجة / البرنامج', 'Institution': 'الجامعة / المؤسسة', 'Dates': 'التواريخ', 'GPA (optional)': 'المعدل التراكمي (اختياري)',
    'Expected Graduation': 'التخرج المتوقع', 'Relevant Coursework (optional)': 'المواد ذات الصلة (اختياري)', 'Details (optional)': 'تفاصيل (اختياري)',
    '+ Add Education': '+ إضافة تعليم', 'Experience & Internships': 'الخبرات والتدريب',
    'Include part-time jobs, prior internships, or volunteer roles — it\'s okay if this is your first one.': 'أضف الوظائف الجزئية أو التدريبات السابقة أو الأدوار التطوعية — لا بأس إن كانت هذه أول تجربة لك.',
    'Job Title': 'المسمى الوظيفي', 'Company': 'الشركة', 'Bullet points (one per line)': 'النقاط (نقطة في كل سطر)', '+ Add Experience': '+ إضافة خبرة',
    'Activities & Leadership': 'الأنشطة والقيادة', 'One activity per line — clubs, student organizations, volunteering': 'نشاط واحد في كل سطر — أندية، اتحادات طلابية، تطوع',
    'Projects': 'المشاريع', 'Project Name': 'اسم المشروع', 'Link (optional)': 'رابط (اختياري)', '+ Add Project': '+ إضافة مشروع',
    'Skills & Languages': 'المهارات واللغات', 'One skill or language per line': 'مهارة أو لغة في كل سطر',
    'Certificates': 'الشهادات', 'Certificate Name': 'اسم الشهادة', '+ Add Certificate': '+ إضافة شهادة',
    'Download as PDF': 'تحميل بصيغة PDF', 'Download as Word': 'تحميل بصيغة Word',
    'PDF opens your browser\'s print dialog — choose "Save as PDF" as the destination. Word downloads a .doc file you can edit in Microsoft Word.': 'يفتح PDF نافذة الطباعة في متصفحك — اختر «حفظ كـ PDF» كوجهة. أما Word فيحمّل ملف ‎.doc يمكنك تعديله في Microsoft Word.',
    'Auto-save is on': 'الحفظ التلقائي مفعّل', 'Clear saved data': 'مسح البيانات المحفوظة',
    'Editor': 'المحرر', 'Preview': 'المعاينة', 'Remove': 'إزالة',
    'Saving…': 'جارٍ الحفظ…', 'Saved data cleared': 'تم مسح البيانات المحفوظة', 'Restored your saved CV': 'تمت استعادة سيرتك المحفوظة',
    'Auto-save is unavailable in this browser': 'الحفظ التلقائي غير متاح في هذا المتصفح',
    'Welcome back! Your saved CV has been restored.': 'أهلًا بعودتك! تمت استعادة سيرتك المحفوظة.',
    'Download started — add more details to make your CV stronger': 'بدأ التحميل — أضف المزيد من التفاصيل لتقوية سيرتك',
    'Your CV is ready — good luck with your applications!': 'سيرتك جاهزة — بالتوفيق في طلباتك!',
    'All set — download your CV!': 'كل شيء جاهز — حمّل سيرتك!',
    'Add your full name': 'أضف اسمك الكامل', 'Add your email': 'أضف بريدك الإلكتروني', 'Add your phone number': 'أضف رقم هاتفك',
    'Add your education': 'أضف تعليمك', 'Write a short objective': 'اكتب هدفًا مختصرًا', 'List your skills': 'اذكر مهاراتك',
    'Add a project or experience': 'أضف مشروعًا أو خبرة', 'Add your field of study or target role': 'أضف مجال دراستك أو دورك المستهدف',
    'Clear everything you have entered and start over? This cannot be undone.': 'هل تريد مسح كل ما أدخلته والبدء من جديد؟ لا يمكن التراجع عن هذا.',
    'Drag to resize · double-click to reset': 'اسحب لتغيير الحجم · انقر مرتين للإعادة', 'Resize the form panel': 'تغيير حجم لوحة النموذج',
    'Change background': 'تغيير الخلفية', 'No suggestions': 'لا توجد اقتراحات',
    /* assistant tips */
    'Add your full name. It is the first thing recruiters look for.': 'أضف اسمك الكامل. فهو أول ما يبحث عنه مسؤولو التوظيف.',
    'Add an email address so recruiters can reach you.': 'أضف بريدًا إلكترونيًا ليتمكن مسؤولو التوظيف من التواصل معك.',
    'Your email address looks incomplete. Check it for typos.': 'يبدو بريدك الإلكتروني غير مكتمل. راجعه للتأكد من خلوه من الأخطاء.',
    'Add a phone number. Many recruiters call first.': 'أضف رقم هاتف. كثير من مسؤولي التوظيف يتصلون أولًا.',
    'Your phone number looks too short. Include the full number with country code.': 'يبدو رقم هاتفك قصيرًا. أدخل الرقم كاملًا مع رمز الدولة.',
    'Add your field of study or target role under your name, e.g. “Marketing Student, seeking Marketing Intern role”.': 'أضف مجال دراستك أو دورك المستهدف أسفل اسمك، مثل: «طالب تسويق يبحث عن تدريب في التسويق».',
    'Add your LinkedIn profile. Many internship recruiters check it.': 'أضف ملفك على LinkedIn. كثير من مسؤولي توظيف المتدربين يطّلعون عليه.',
    'Write a short objective: the role you want and what you bring, in 2–3 sentences.': 'اكتب هدفًا مختصرًا: الدور الذي تريده وما تقدّمه، في 2–3 جمل.',
    'Avoid “I” and “my” in your objective. Start with who you are, e.g. “Computer Science student seeking…”.': 'تجنّب «أنا» و«لي» في هدفك. ابدأ بتعريف نفسك، مثل: «طالب علوم حاسب يبحث عن…».',
    'Replace buzzwords like “hardworking” or “team player” with proof: a skill, a project or a result.': 'استبدل العبارات الرنانة مثل «مجتهد» أو «يعمل ضمن فريق» بدليل: مهارة أو مشروع أو نتيجة.',
    'Add dates or an expected graduation year to your education.': 'أضف تواريخ أو سنة التخرج المتوقعة إلى تعليمك.',
    'Add your education. It is the most important section when you are a student.': 'أضف تعليمك. إنه أهم قسم عندما تكون طالبًا.',
    'Add at least one project or experience. Class projects, volunteering and club work all count.': 'أضف مشروعًا أو خبرة واحدة على الأقل. مشاريع الدراسة والتطوع وأنشطة الأندية كلها تُحتسب.',
    'Projects show initiative. Add one, even if it is from a class or a personal build.': 'المشاريع تُظهر المبادرة. أضف مشروعًا ولو كان من مادة دراسية أو عملًا شخصيًا.',
    'Swap phrases like “responsible for” or “worked on” for strong verbs such as Led, Built or Designed.': 'استبدل عبارات مثل «مسؤول عن» أو «عملت على» بأفعال قوية مثل قُدت وبنيت وصمّمت.',
    'Add numbers where you can (team size, percentages, users, hours). For example: “Increased sign-ups by 20%”.': 'أضف أرقامًا حيثما أمكن (حجم الفريق، نسب، مستخدمون، ساعات). مثال: «زِدت عدد المشتركين بنسبة 20%».',
    'Keep each entry to about 3–5 bullets. Recruiters skim.': 'اجعل كل بند في حدود 3–5 نقاط. مسؤولو التوظيف يقرؤون بسرعة.',
    'List your skills, one per line. Recruiters and ATS software scan for them.': 'اذكر مهاراتك، مهارة في كل سطر. يبحث عنها مسؤولو التوظيف وبرامج ATS.',
    'Keep each skill short, one per line (for example “Excel” rather than a full sentence).': 'اجعل كل مهارة قصيرة وفي سطر مستقل (مثل «Excel» بدلًا من جملة كاملة).',
    'Add clubs, volunteering or leadership roles. They matter a lot when you have little work experience.': 'أضف الأندية أو التطوع أو أدوار القيادة. هي مهمة جدًا عندما تكون خبرتك العملية قليلة.',
    'Your CV will likely run past one page. For internships, one page is ideal. Trim older or less relevant bullets.': 'من المرجح أن تتجاوز سيرتك صفحة واحدة. للتدريب، صفحة واحدة هي الأفضل. اختصر النقاط القديمة أو الأقل صلة.',
    'Looking good! No issues found. Download your CV when you are ready.': 'تبدو رائعة! لم نجد أي مشكلات. حمّل سيرتك عندما تكون جاهزًا.',
    'No critical gaps. The tips above would make your CV stronger.': 'لا توجد ثغرات حرجة. النصائح أعلاه ستجعل سيرتك أقوى.',
    /* placeholders */
    'Full Name ': 'الاسم الكامل', 'e.g. Marketing Student — seeking Marketing Intern role': 'مثال: طالب تسويق — يبحث عن تدريب في التسويق',
    'Email Address': 'البريد الإلكتروني', 'Phone Number': 'رقم الهاتف', 'City, Country': 'المدينة، الدولة',
    'linkedin.com/in/yourname': 'linkedin.com/in/yourname', 'github.com/yourusername': 'github.com/yourusername',
    'e.g. June 2026': 'مثال: يونيو 2026', 'e.g. 3 months, full-time': 'مثال: 3 أشهر، دوام كامل',
    'e.g. A motivated second-year Computer Science student seeking a Software Engineering internship to apply my skills in...': 'مثال: طالب متحمس في السنة الثانية بعلوم الحاسب يبحث عن تدريب في هندسة البرمجيات لتطبيق مهاراتي في...',
    'University Name': 'اسم الجامعة', 'Start Date – End Date | Location': 'تاريخ البداية – تاريخ النهاية | الموقع',
    'e.g. 3.7 / 4.0': 'مثال: 3.7 / 4.0', 'e.g. 2027': 'مثال: 2027', 'e.g. Data Structures, Marketing Analytics': 'مثال: هياكل البيانات، تحليلات التسويق',
    'Additional details (optional)': 'تفاصيل إضافية (اختياري)', 'Company Name': 'اسم الشركة',
    'Responsibility or achievement 1\nResponsibility or achievement 2': 'مسؤولية أو إنجاز 1\nمسؤولية أو إنجاز 2',
    'Member, Robotics Club — led a team of 5 to build a competition robot\nVolunteer, Local Food Bank': 'عضو نادي الروبوتات — قدت فريقًا من 5 أشخاص لبناء روبوت للمسابقات\nمتطوع، بنك الطعام المحلي',
    'https://github.com/you/project': 'https://github.com/you/project', 'Start Date – End Date': 'تاريخ البداية – تاريخ النهاية',
    'Project detail 1\nProject detail 2': 'تفصيل المشروع 1\nتفصيل المشروع 2', 'Skill 1\nSkill 2\nSkill 3': 'مهارة 1\nمهارة 2\nمهارة 3',
    'https://credential-url.com': 'https://credential-url.com',
    /* matcher */
    'See how well your CV fits': 'اكتشف مدى توافق سيرتك مع', 'a job': 'وظيفة',
    'Pick your CV, paste a job description, and get a match score, the skills you already show, the ones you are missing, and ideas to improve.': 'اختر سيرتك، والصق وصف الوظيفة، لتحصل على نسبة التوافق والمهارات التي تُظهرها والمهارات الناقصة وأفكار للتحسين.',
    'Keyword-based, not AI.': 'مبني على الكلمات المفتاحية، وليس ذكاءً اصطناعيًا.',
    'The score compares words and skills in your CV with the job description. Everything runs in your browser and your CV is never uploaded.': 'تقارن النسبة بين الكلمات والمهارات في سيرتك ووصف الوظيفة. كل شيء يعمل داخل متصفحك ولا يتم رفع سيرتك أبدًا.',
    'Choose your CV': 'اختر سيرتك', 'My saved CV': 'سيرتي المحفوظة', 'From Build Your CV': 'من «أنشئ سيرتك الذاتية»',
    'Upload a CV': 'رفع سيرة ذاتية', 'PDF or Word file': 'ملف PDF أو Word', 'Edit in Build Your CV': 'عدّل في «أنشئ سيرتك الذاتية»',
    'No saved CV found in this browser yet.': 'لا توجد سيرة محفوظة في هذا المتصفح بعد.',
    'first. It saves automatically. Or switch to': 'أولًا. فهي تُحفظ تلقائيًا. أو انتقل إلى',
    'Choose a file or drop it here': 'اختر ملفًا أو أفلته هنا',
    'PDF, DOCX or TXT, up to 5 MB. Read on your device only.': 'PDF أو DOCX أو TXT، حتى 5 ميجابايت. تُقرأ على جهازك فقط.',
    'Paste the job description': 'الصق وصف الوظيفة', 'Job title': 'المسمى الوظيفي', '(optional, improves the role check)': '(اختياري، يحسّن فحص الدور)',
    'Job description': 'وصف الوظيفة', 'Check match': 'افحص التوافق', 'Clear (button)': 'مسح',
    'Your results will appear here': 'ستظهر نتائجك هنا', 'Choose a CV, paste a job description and press': 'اختر سيرة، والصق وصف الوظيفة، ثم اضغط',
    'OUT OF 100': 'من 100', 'Score breakdown': 'تفاصيل النسبة', 'Matching skills': 'المهارات المتطابقة', 'Missing skills': 'المهارات الناقصة',
    'Other keywords from the job post': 'كلمات مفتاحية أخرى من الوظيفة', 'How to improve': 'كيف تتحسن', 'Improve my CV': 'حسّن سيرتي',
    'This is a keyword-overlap estimate to help you tailor your CV. It does not predict what any recruiter or ATS will decide. Only add skills you genuinely have.': 'هذا تقدير قائم على تطابق الكلمات لمساعدتك على تخصيص سيرتك. وهو لا يتنبأ بقرار أي مسؤول توظيف أو نظام ATS. أضف فقط المهارات التي تمتلكها فعلًا.',
    'How is the score calculated?': 'كيف تُحسب النسبة؟',
    'There is no AI model and no server involved. The page runs a simple, fixed set of rules on your device:': 'لا يوجد نموذج ذكاء اصطناعي ولا خادم. تُنفّذ الصفحة مجموعة قواعد بسيطة وثابتة على جهازك:',
    'Skills (60%).': 'المهارات (60%).',
    'We look for roughly 280 common skills, tools and languages in the job description (with alternative spellings such as “JS” for JavaScript). Each skill counts once. Skills under “preferred” or “nice to have” headings count half; skills mentioned more than once count 1.5×. The share found in your CV is your skills score.': 'نبحث عن نحو 280 مهارة وأداة ولغة شائعة في وصف الوظيفة (مع تهجئات بديلة مثل «JS» لـ JavaScript). تُحتسب كل مهارة مرة واحدة. المهارات تحت عناوين «مفضّل» أو «ميزة إضافية» تُحتسب بنصف قيمتها، والمذكورة أكثر من مرة تُحتسب 1.5×. وحصتها الموجودة في سيرتك هي نسبة المهارات.',
    'Keywords (30%).': 'الكلمات المفتاحية (30%).',
    'We also pick the words and two-word phrases that repeat in the job post (ignoring common filler) and check whether your CV uses them.': 'نختار أيضًا الكلمات والعبارات المكوّنة من كلمتين المتكررة في الوظيفة (مع تجاهل الحشو الشائع) ونتحقق من استخدام سيرتك لها.',
    'Role words (10%).': 'كلمات الدور (10%).',
    'If you enter a job title, we check how many of its words appear in your CV.': 'إذا أدخلت مسمى وظيفيًا، نتحقق من عدد كلماته الموجودة في سيرتك.',
    'If a part cannot be measured (for example, no job title entered, or fewer than three repeated keywords in a short post), its weight is shared among the others. Word forms are compared loosely (“analysis” and “analyses”), but meaning is not: “team lead” and “manager” are different words to this tool.': 'إذا تعذّر قياس جزء (مثل عدم إدخال مسمى وظيفي، أو وجود أقل من ثلاث كلمات متكررة في وصف قصير) يُوزَّع وزنه على الأجزاء الأخرى. تُقارن أشكال الكلمات بمرونة («analysis» و«analyses»)، أما المعنى فلا: «team lead» و«manager» كلمتان مختلفتان لهذه الأداة.',
    'Privacy.': 'الخصوصية.',
    'Your saved CV is read from this browser. Uploaded files and the job description stay on your device. PDF and Word files are read by open-source libraries loaded from a public CDN the first time you upload one.': 'تُقرأ سيرتك المحفوظة من هذا المتصفح. الملفات المرفوعة ووصف الوظيفة تبقى على جهازك. تُقرأ ملفات PDF وWord بمكتبات مفتوحة المصدر تُحمَّل من شبكة CDN عامة عند أول رفع.',
    'CV source': 'مصدر السيرة', 'e.g. Marketing Intern': 'مثال: متدرب تسويق',
    'Paste the full job post here: responsibilities, requirements and nice-to-haves.': 'الصق إعلان الوظيفة كاملًا هنا: المسؤوليات والمتطلبات والمزايا الإضافية.',
    'Untitled CV': 'سيرة بدون عنوان', 'Not enough to compare': 'لا توجد بيانات كافية للمقارنة', 'not measured': 'غير مقاس',
    'Strong match': 'توافق قوي', 'Your CV already covers most of what this job asks for.': 'سيرتك تغطي بالفعل معظم ما تطلبه هذه الوظيفة.',
    'Good match': 'توافق جيد', 'You cover a fair amount. A few targeted edits could raise it.': 'تغطي قدرًا جيدًا. بضعة تعديلات موجهة قد ترفع النسبة.',
    'Partial match': 'توافق جزئي', 'Some overlap, but important skills or wording are missing.': 'هناك بعض التطابق، لكن تنقص مهارات أو صياغات مهمة.',
    'Low match': 'توافق منخفض', 'Little overlap with this post. Consider whether the role fits, or tailor your CV.': 'تطابق ضعيف مع هذه الوظيفة. فكّر في مدى ملاءمة الدور، أو خصّص سيرتك.',
    'Skills': 'المهارات', 'Keywords': 'الكلمات المفتاحية', 'Role words': 'كلمات الدور', 'required': 'مطلوبة', 'nice to have': 'ميزة إضافية',
    'Strong match. Tailor your objective to this role, proofread, and apply.': 'توافق قوي. خصّص هدفك لهذا الدور، وراجع النص، ثم قدّم.',
    'No obvious gaps found. Re-read the job post once more and make sure your top three strengths are easy to spot.': 'لم نجد ثغرات واضحة. أعد قراءة الوظيفة مرة أخرى وتأكد من أن أبرز ثلاث نقاط قوة لديك سهلة الملاحظة.',
    'Add measurable results to your bullets (numbers, percentages, team sizes), for example “Increased sign-ups by 20%”.': 'أضف نتائج قابلة للقياس إلى نقاطك (أرقام، نسب، أحجام فرق)، مثل «زِدت عدد المشتركين بنسبة 20%».',
    'None of the skills in this job post were found in your CV.': 'لم نجد أيًا من المهارات المذكورة في هذه الوظيفة داخل سيرتك.',
    'No recognisable skills were found in the job post.': 'لم نعثر على مهارات معروفة في إعلان الوظيفة.',
    'Only add skills you genuinely have. Required ones are listed first.': 'أضف فقط المهارات التي تمتلكها فعلًا. المهارات المطلوبة مدرجة أولًا.',
    'Nothing missing. Your CV covers every skill we found in the post.': 'لا شيء ناقص. سيرتك تغطي كل مهارة وجدناها في الإعلان.',
    'No saved CV found in this browser yet. Build your CV first (it saves automatically), or choose “Upload a CV”.': 'لا توجد سيرة محفوظة في هذا المتصفح بعد. أنشئ سيرتك أولًا (تُحفظ تلقائيًا)، أو اختر «رفع سيرة ذاتية».',
    'Still reading your file. Try again in a moment.': 'ما زلنا نقرأ ملفك. حاول مرة أخرى بعد لحظات.',
    'Upload your CV first, or choose “My saved CV”.': 'ارفع سيرتك أولًا، أو اختر «سيرتي المحفوظة».',
    'Paste a fuller job description (at least a few sentences) so there is enough to compare.': 'الصق وصفًا وظيفيًا أكمل (بضع جمل على الأقل) ليكون هناك ما يكفي للمقارنة.',
    'That file type is not supported. Please use PDF, DOCX or TXT.': 'نوع الملف غير مدعوم. يرجى استخدام PDF أو DOCX أو TXT.',
    'That file is larger than 5 MB. Please use a smaller file.': 'حجم الملف أكبر من 5 ميجابايت. يرجى استخدام ملف أصغر.',
    'That file is not a valid PDF.': 'هذا الملف ليس PDF صالحًا.',
    'That file is not a valid DOCX. Try saving it again as .docx or PDF.': 'هذا الملف ليس DOCX صالحًا. جرّب حفظه مجددًا بصيغة ‎.docx أو PDF.',
    'Old binary .doc files cannot be read in the browser. Please save the file as .docx or PDF.': 'لا يمكن قراءة ملفات ‎.doc القديمة في المتصفح. يرجى حفظ الملف بصيغة ‎.docx أو PDF.',
    'The PDF/Word reader could not be loaded (it needs an internet connection). Try a .txt file or check your connection.': 'تعذّر تحميل قارئ PDF/Word (يحتاج إلى اتصال بالإنترنت). جرّب ملف ‎.txt أو تحقق من اتصالك.',
    'No readable text was found. Scanned or image-only files are not supported. Try a text-based PDF or DOCX.': 'لم نجد نصًا قابلًا للقراءة. الملفات الممسوحة ضوئيًا أو المكوّنة من صور فقط غير مدعومة. جرّب PDF أو DOCX نصيًا.',
    'Reading…': 'جارٍ القراءة…',
    /* games */
    'Daily puzzles': 'ألغاز يومية', 'Two-minute brain breaks. A new puzzle every day.': 'استراحات ذهنية لدقيقتين. لغز جديد كل يوم.',
    'Bend one beam of light with a few mirrors and light every bulb.': 'اعكس شعاع ضوء واحدًا بعدة مرايا وأضئ كل المصابيح.',
    'Slide the whole board and park every tile.': 'حرّك اللوحة بالكامل وضع كل مربع في مكانه.',
    'Rearrange colors so no neighbors match.': 'أعد ترتيب الألوان بحيث لا يتشابه أي جارين.',
    'Repeat the pattern from memory.': 'أعد النمط من الذاكرة.',
    'PLAY NOW': 'العب الآن', 'COMING SOON': 'قريبًا', '← Back to website': '→ العودة إلى الموقع',
    'Tap a tile to place a mirror. Light': 'المس مربعًا لوضع مرآة. أضئ', 'every bulb': 'كل المصابيح', 'with the mirrors you have.': 'بالمرايا المتاحة لك.',
    'Mirrors': 'المرايا', 'Bulbs': 'المصابيح', 'All lit!': 'أُضيء كل شيء!', 'Copy result': 'نسخ النتيجة', 'New puzzle': 'لغز جديد',
    'Hint': 'تلميح', 'Reset': 'إعادة', 'Daily': 'يومي', 'Practice': 'تدريب',
    'Tap once for': 'مسة واحدة لـ', ', twice for': '، ومسّتان لـ', ', a third time to remove. Walls stop the light.': '، وثلاث للإزالة. الجدران توقف الضوء.',
    'Copied!': 'تم النسخ!', 'No mirrors left — remove one first': 'لا توجد مرايا متبقية — أزل واحدة أولًا',
    'Hint: a mirror was placed for you': 'تلميح: وُضعت مرآة لك', 'Bulbs cannot hold mirrors': 'لا يمكن وضع مرايا على المصابيح', 'Walls cannot hold mirrors': 'لا يمكن وضع مرايا على الجدران'
  };

  /* dynamic strings with numbers / names */
  var PAT = [
    [/^(Skills|Keywords|Role words) \((\d+)% weight\)$/, function (m) { return ({ 'Skills': 'المهارات', 'Keywords': 'الكلمات المفتاحية', 'Role words': 'كلمات الدور' })[m[1]] + ' (وزن ' + m[2] + '%)'; }],
    [/^Saved (.+)$/, function (m) { return 'تم الحفظ ' + m[1]; }],
    [/^Next: (.+)$/, function (m) { var t = tr(m[1].charAt(0).toUpperCase() + m[1].slice(1)); return 'التالي: ' + (t || m[1]); }],
    [/^What’s missing\? \((\d+) left\)$/, function (m) { return 'ما الناقص؟ (' + m[1] + ' متبقٍ)'; }],
    [/^(\d+) suggestions?$/, function (m) { return m[1] + ' اقتراحات'; }],
    [/^Your objective is short \((\d+) words\)\. Aim for 30–60 words: target role, key skills and what you want to learn\.$/, function (m) { return 'هدفك قصير (' + m[1] + ' كلمة). استهدف 30–60 كلمة: الدور المستهدف والمهارات الأساسية وما تريد تعلمه.'; }],
    [/^Your objective is long \((\d+) words\)\. Keep it to 2–3 sentences so it actually gets read\.$/, function (m) { return 'هدفك طويل (' + m[1] + ' كلمة). اجعله في 2–3 جمل ليُقرأ فعلًا.'; }],
    [/^List at least 5 relevant skills \(you have (\d+)\)\.$/, function (m) { return 'اذكر 5 مهارات ذات صلة على الأقل (لديك ' + m[1] + ').'; }],
    [/^Your CV text is quite short \((\d+) words\)\. Add detail on projects, coursework and activities\.$/, function (m) { return 'نص سيرتك قصير جدًا (' + m[1] + ' كلمة). أضف تفاصيل عن المشاريع والمواد الدراسية والأنشطة.'; }],
    [/^Your CV is long \((\d+) words\)\. For internships, one page is ideal\. Cut the least relevant points\.$/, function (m) { return 'سيرتك طويلة (' + m[1] + ' كلمة). للتدريب، صفحة واحدة هي الأفضل. احذف النقاط الأقل صلة.'; }],
    [/^(\d+) words?$/, function (m) { return m[1] + ' كلمة'; }],
    [/^Ready · (\d+) words found$/, function (m) { return 'جاهز · تم العثور على ' + m[1] + ' كلمة'; }],
    [/^(\d+) of (\d+) skills found$/, function (m) { return m[1] + ' من ' + m[2] + ' مهارة'; }],
    [/^(\d+) of (\d+) keywords found$/, function (m) { return m[1] + ' من ' + m[2] + ' كلمة مفتاحية'; }],
    [/^(\d+) of (\d+) title words found$/, function (m) { return m[1] + ' من ' + m[2] + ' من كلمات المسمى'; }],
    [/^(\d+) skills?$/, function (m) { return m[1] + ' مهارة'; }],
    [/^(\d+) education entr(?:y|ies)$/, function (m) { return m[1] + ' بند تعليم'; }],
    [/^(\d+) experiences?$/, function (m) { return m[1] + ' خبرة'; }],
    [/^(\d+) projects?$/, function (m) { return m[1] + ' مشروع'; }],
    [/^Last saved (.+)$/, function (m) { return 'آخر حفظ ' + m[1]; }],
    [/^Daily · (.+)$/, function (m) { return 'يومي · ' + m[1]; }],
    [/^(\d+) mirrors?$/, function (m) { return m[1] + ' مرايا'; }],
    [/^Nice to have: (.+)\. Not essential, but worth mentioning if they apply to you\.$/, function (m) { return 'ميزة إضافية: ' + m[1] + '. ليست أساسية، لكن يستحق ذكرها إن كانت تنطبق عليك.'; }],
    [/^The job asks for (.+?)( and more)?\. If you have real experience with (it|these), add (?:it|them) to your Skills and show (?:it|them) in a project or experience bullet\.$/, function (m) { return 'تطلب الوظيفة: ' + m[1] + (m[2] ? ' وغيرها' : '') + '. إن كانت لديك خبرة حقيقية بـ' + (m[3] === 'it' ? 'ها' : 'ها') + '، أضفها إلى مهاراتك وأظهرها في مشروع أو نقطة خبرة.'; }],
    [/^(.+) (?:appears|appear) only in your Skills list\. Add a bullet that shows (?:it|them) in use\.$/, function (m) { return m[1] + ' تظهر فقط في قائمة مهاراتك. أضف نقطة تُظهر استخدامها فعليًا.'; }],
    [/^The job post uses words your CV does not: (.+)\. Where it is true, use the same wording\. Applicant tracking systems match exact words\.$/, function (m) { return 'يستخدم إعلان الوظيفة كلمات لا تستخدمها سيرتك: ' + m[1] + '. حيثما كان ذلك صحيحًا، استخدم الصياغة نفسها. فأنظمة تتبع المتقدمين تطابق الكلمات حرفيًا.'; }],
    [/^Mention the target role \((.+)\) in your headline or objective so the match is obvious\.$/, function (m) { return 'اذكر الدور المستهدف (' + m[1] + ') في عنوانك أو هدفك ليكون التوافق واضحًا.'; }]
  ];
  /* “title (“role”)” uses curly quotes in source; make the matcher tolerant */
  function norm(s) { return s.replace(/\s+/g, ' ').trim().replace(/[’]/g, '’'); }
  function tr(s) {
    var k = norm(s);
    if (!k) return null;
    if (Object.prototype.hasOwnProperty.call(AR, k)) return AR[k];
    var k2 = k.replace(/'/g, '’'); if (AR[k2]) return AR[k2];
    var k3 = k.replace(/’/g, "'"); if (AR[k3]) return AR[k3];
    for (var i = 0; i < PAT.length; i++) { var m = k.match(PAT[i][0]); if (m) return PAT[i][1](m); }
    return null;
  }

  /* ------------------------------------------------------------------ *
   *  Translation engine (text nodes + attributes), reversible
   * ------------------------------------------------------------------ */
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  var nodes = new Map(); // textNode -> {en, ar}
  var els = new Map();   // element -> {attr: {en, ar}}
  var obs = null, busy = false;

  function skipped(el) {
    if (!el || !el.closest) return true;
    if (el.closest('.cv,.cv-stage,.cv-mock,script,style,noscript,textarea,[data-nx-skip]')) return true;
    return false;
  }
  function trNode(n) {
    var p = n.parentElement;
    if (!p || skipped(p)) return;
    var v = n.nodeValue;
    if (!v || !v.trim()) return;
    var rec = nodes.get(n);
    if (rec && rec.ar === v) return;
    var t = tr(p.getAttribute('data-nx') || v);
    if (t == null) return;
    var lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0];
    var out = lead + t + trail;
    nodes.set(n, { en: v, ar: out });
    n.nodeValue = out;
  }
  function trAttrs(el) {
    if (!el.closest || el.closest('.cv,.cv-stage,.cv-mock,[data-nx-skip]')) return;
    ATTRS.forEach(function (a) {
      var v = el.getAttribute(a);
      if (!v || !v.trim()) return;
      var rec = els.get(el), cur = rec && rec[a];
      if (cur && cur.ar === v) return;
      var t = tr(v);
      if (t == null) return;
      rec = rec || {}; rec[a] = { en: v, ar: t }; els.set(el, rec);
      el.setAttribute(a, t);
    });
  }
  function walk(rootEl) {
    if (rootEl.nodeType === 3) { trNode(rootEl); return; }
    if (rootEl.nodeType !== 1) return;
    if (skipped(rootEl)) return;
    var w = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) {
        if (n.nodeType === 1 && n.matches && n.matches('.cv,.cv-stage,.cv-mock,script,style,noscript,textarea,[data-nx-skip]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n = w.currentNode;
    if (rootEl.nodeType === 1) trAttrs(rootEl);
    while ((n = w.nextNode())) { if (n.nodeType === 3) trNode(n); else trAttrs(n); }
  }
  function titleAr() {
    var T = {
      index: 'NEXORA — منشئ سير ذاتية مجاني متوافق مع ATS لطلاب MUST',
      build: 'أنشئ سيرتك الذاتية — NEXORA',
      matcher: 'مطابقة الوظائف — NEXORA',
      games: 'الألعاب — ألغاز يومية | NEXORA',
      glow: 'Glow — لغز ضوء يومي | NEXORA'
    };
    return T[root.getAttribute('data-page')] || document.title;
  }
  var titleEn = document.title;
  function toAr() {
    stopObs();
    walk(document.body);
    document.title = titleAr();
    startObs();
  }
  function toEn() {
    stopObs();
    nodes.forEach(function (rec, n) { if (n.isConnected && n.nodeValue === rec.ar) n.nodeValue = rec.en; });
    els.forEach(function (rec, el) {
      Object.keys(rec).forEach(function (a) { if (el.getAttribute(a) === rec[a].ar) el.setAttribute(a, rec[a].en); });
    });
    nodes.clear(); els.clear();
    document.title = titleEn;
    startObs();
  }
  function startObs() {
    if (lang !== 'ar') return;
    if (!obs) {
      obs = new MutationObserver(function (list) {
        if (busy) return;
        busy = true; obs.disconnect();
        try {
          list.forEach(function (m) {
            if (m.type === 'characterData') trNode(m.target);
            else if (m.type === 'attributes') trAttrs(m.target);
            else m.addedNodes.forEach(function (n) { walk(n); });
          });
        } finally { busy = false; obs.observe(document.body, cfg); }
      });
    }
    obs.observe(document.body, cfg);
  }
  var cfg = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS };
  function stopObs() { if (obs) { obs.disconnect(); obs.takeRecords(); } }

  /* confirm()/alert() text from page scripts */
  ['confirm', 'alert'].forEach(function (fn) {
    var orig = window[fn];
    window[fn] = function (msg) { return orig.call(window, lang === 'ar' ? (tr(String(msg)) || msg) : msg); };
  });

  /* ------------------------------------------------------------------ *
   *  Theme + language controls
   * ------------------------------------------------------------------ */
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function setTheme(t) {
    root.setAttribute('data-theme', t); store(KEY_THEME, t);
    document.dispatchEvent(new CustomEvent('nexora:theme', { detail: t }));
    var mc = document.querySelector('meta[name="theme-color"]');
    if (mc) mc.setAttribute('content', t === 'dark' ? '#0B0F1A' : '#F8FAFC');
    refreshLabels();
  }
  function setLang(l) {
    lang = l === 'ar' ? 'ar' : 'en';
    root.setAttribute('lang', lang); root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr'); store(KEY_LANG, lang);
    if (lang === 'ar') toAr(); else toEn();
    refreshLabels();
    document.dispatchEvent(new CustomEvent('nexora:lang', { detail: lang }));
  }
  var SUN = '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>';
  var MOON = '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.6 8.6 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z"/></svg>';
  var GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9S14.600 18.400 12 21c-2.600-2.600-3.900-5.600-3.900-9S9.400 5.600 12 3z"/></svg>';
  var toolsEls = [];
  function buildTools() {
    var w = document.createElement('div'); w.className = 'nx-tools'; w.setAttribute('data-nx-skip', '');
    var lb = document.createElement('button'); lb.type = 'button'; lb.className = 'nx-btn nx-lang'; lb.innerHTML = GLOBE + '<span></span>';
    var tb = document.createElement('button'); tb.type = 'button'; tb.className = 'nx-btn nx-theme'; tb.innerHTML = SUN + MOON;
    lb.addEventListener('click', function () { setLang(lang === 'ar' ? 'en' : 'ar'); });
    tb.addEventListener('click', function () { setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); });
    w.appendChild(lb); w.appendChild(tb); toolsEls.push(w); return w;
  }
  function refreshLabels() {
    var dark = root.getAttribute('data-theme') === 'dark';
    toolsEls.forEach(function (w) {
      var lb = w.querySelector('.nx-lang'), tb = w.querySelector('.nx-theme');
      lb.querySelector('span').textContent = lang === 'ar' ? 'EN' : 'ع';
      lb.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
      lb.title = lang === 'ar' ? 'English' : 'العربية';
      tb.setAttribute('aria-label', lang === 'ar' ? (dark ? 'التبديل إلى المظهر الفاتح' : 'التبديل إلى المظهر الداكن') : (dark ? 'Switch to light theme' : 'Switch to dark theme'));
      tb.title = tb.getAttribute('aria-label');
      tb.setAttribute('aria-pressed', dark ? 'true' : 'false');
    });
  }
  function mount() {
    var navIn = document.querySelector('.nav-in'), site = document.querySelector('.site-nav'), top = document.querySelector('header.top');
    if (navIn) {
      var t = buildTools(), burger = navIn.querySelector('.burger');
      navIn.insertBefore(t, burger || null);
    } else if (site) {
      (document.querySelector('.form-panel .brand') || site).appendChild(buildTools());
    } else if (top) {
      top.appendChild(buildTools());
    }
    refreshLabels();
  }

  function fx() {
    var nav = document.querySelector('.nav');
    if (nav) { var on = function () { nav.classList.toggle('scrolled', window.scrollY > 12); }; on(); window.addEventListener('scroll', on, { passive: true }); }
    var rv = [].slice.call(document.querySelectorAll('.rv'));
    if (rv.length && 'IntersectionObserver' in window && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      root.classList.add('nx-rv');
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      rv.forEach(function (el) { io.observe(el); });
      setTimeout(function () { rv.forEach(function (el) { el.classList.add('in'); }); }, 6000);
    }
    [].forEach.call(document.querySelectorAll('.x-b'), function (c) {
      c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
    });
  }
  function init() {
    mount(); fx();
    if (lang === 'ar') toAr();
    var mc = document.querySelector('meta[name="theme-color"]');
    if (mc) mc.setAttribute('content', root.getAttribute('data-theme') === 'dark' ? '#0B0F1A' : '#F8FAFC');
    /* keep language/theme in sync across tabs and pages */
    window.addEventListener('storage', function (e) {
      if (e.key === KEY_THEME && e.newValue) setTheme(e.newValue);
      if (e.key === KEY_LANG && e.newValue && e.newValue !== lang) setLang(e.newValue);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.NEXORA = { setLang: setLang, setTheme: setTheme, t: tr };
})();
