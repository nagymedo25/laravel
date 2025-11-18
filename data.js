const definitions = [
    // --- Unit Terminology ---
    {
        term: "Laravel",
        en: "A free, open-source PHP web framework",
        ar: "إطار عمل PHP مجاني ومفتوح المصدر",
        eg: "أداة مجانية بتسهل عليك بناء مواقع الويب بـ PHP."
    },
    {
        term: "PHP Framework",
        en: "A platform for building PHP web applications",
        ar: "منصة لبناء تطبيقات الويب بلغة PHP",
        eg: "أرضية عمل وأدوات جاهزة عشان تبني موقعك بنظام."
    },
    {
        term: "Open-source",
        en: "Software with source code available for modification",
        ar: "برمجيات كودها المصدري متاح للتعديل",
        eg: "برنامج الكود بتاعه مفتوح للكل، أي حد يقدر يشوفه ويعدل عليه."
    },
    {
        term: "MVC Architecture",
        en: "Model-View-Controller design pattern",
        ar: "نمط تصميم (نموذج-عرض-تحكم)",
        eg: "نظام تقسيم الكود لثلاثة أجزاء: بيانات، وشاشة عرض، وتحكم."
    },
    {
        term: "Cache Memory Integration",
        en: "Temporary data storage for performance",
        ar: "تخزين البيانات مؤقتاً لتحسين الأداء",
        eg: "ذاكرة سريعة بتخزن الحاجات المتكررة عشان الموقع يفتح بسرعة."
    },
    {
        term: "URL Routing",
        en: "Defining application endpoints",
        ar: "تحديد نقاط النهاية ومسارات التطبيق",
        eg: "تحديد عناوين الصفحات في موقعك وتوجيهها."
    },
    {
        term: "Database Migration",
        en: "Version control for database schemas",
        ar: "التحكم في إصدارات وهيكلة قاعدة البيانات",
        eg: "ملفات بتتحكم في شكل الجداول وتعديلاتها زي الهندسية."
    },
    {
        term: "Built-in Libraries",
        en: "Pre-packaged code functionalities",
        ar: "مكتبات ووظائف برمجية مجهزة مسبقاً",
        eg: "أكواد ووظائف جاهزة جوه لارفيل بتستخدمها علطول."
    },
    {
        term: "Model",
        en: "Handles data and business logic",
        ar: "يتعامل مع البيانات ومنطق العمل",
        eg: "المسؤول عن التعامل مع الداتابيز والعمليات الحسابية."
    },
    {
        term: "View",
        en: "Presents data to users (UI)",
        ar: "يعرض البيانات للمستخدمين (واجهة المستخدم)",
        eg: "الشاشة اللي اليوزر بيشوفها (HTML)."
    },
    {
        term: "Controller",
        en: "Manages application flow",
        ar: "يدير تدفق التطبيق",
        eg: "المايسترو اللي بيربط بين الموديل والفيو."
    },
    {
        term: "Composer",
        en: "PHP dependency manager",
        ar: "مدير الحزم والتبعيات لـ PHP",
        eg: "برنامج بيحملك المكتبات الخارجية اللي مشروعك محتاجها."
    },
    {
        term: "Laravel Installer",
        en: "Tool for creating Laravel projects",
        ar: "أداة لإنشاء مشاريع لارفيل",
        eg: "أداة بتسطبها عشان تعمل مشروع لارفيل جديد بسهولة."
    },
    {
        term: "Artisan CLI",
        en: "Laravel's command-line interface",
        ar: "واجهة سطر الأوامر الخاصة بـ Laravel",
        eg: "شاشة الأوامر اللي بتكتب فيها (php artisan) عشان تنفذ مهام."
    },
    {
        term: "Development Server",
        en: "Local server for testing",
        ar: "خادم محلي للاختبار",
        eg: "سيرفر شغال على جهازك عشان تجرب عليه الموقع."
    },
    {
        term: "XAMPP/Laragon",
        en: "Local development environments",
        ar: "بيئات تطوير محلية",
        eg: "برامج بتوفرلك سيرفر وقاعدة بيانات على جهازك الشخصي."
    },
    {
        term: "Blade Files",
        en: "Laravel's templating engine",
        ar: "محرك القوالب الخاص بـ Laravel",
        eg: "ملفات الـ View في لارفيل اللي بتسمحلك تكتب كود ديناميكي."
    },
    {
        term: "Routes",
        en: "URL endpoints definition",
        ar: "تعريف نقاط نهاية الروابط",
        eg: "قائمة العناوين اللي بتوصل لأجزاء موقعك."
    },
    {
        term: "Public Folder",
        en: "Web-accessible directory",
        ar: "المجلد المتاح للوصول عبر الويب",
        eg: "الفولدر اللي فيه الصور والملفات اللي أي حد يقدر يفتحها."
    },
    {
        term: "Config Folder",
        en: "Application settings",
        ar: "إعدادات التطبيق",
        eg: "الفولدر اللي فيه ملفات تظبيط الموقع."
    },
    {
        term: "Terminal/Command Prompt",
        en: "Interface for commands",
        ar: "واجهة لكتابة الأوامر",
        eg: "الشاشة السودا اللي بتكتب فيها أوامر للكمبيوتر."
    },
    {
        term: "Localhost",
        en: "Local development address (127.0.0.1)",
        ar: "عنوان التطوير المحلي",
        eg: "عنوان جهازك أنت لما بتفتح الموقع عليه."
    },
    {
        term: "Port 8000",
        en: "Default Laravel development port",
        ar: "منفذ تطوير Laravel الافتراضي",
        eg: "البوابة رقم 8000 اللي لارفيل بيشتغل عليها."
    },

    // --- Page 69 ---
    {
        term: "Routing",
        en: "The process of defining how URLs (endpoints) are connected to specific functions or controllers in Laravel.",
        ar: "عملية تعريف كيفية ربط الروابط بوظائف أو متحكمات محددة.",
        eg: "توجيه اللينكات للكود اللي المفروض يشتغل لما نفتحها."
    },
    {
        term: "HTTP Method",
        en: "The type of request (e.g., GET, POST) used to access a route.",
        ar: "نوع الطلب المستخدم للوصول للرابط.",
        eg: "طريقة الطلب، زي GET لو عايز تعرض صفحة، أو POST لو بتبعت بيانات."
    },
    {
        term: "Route URI",
        en: "The URL path (e.g., /welcome) that triggers a specific action.",
        ar: "مسار الرابط الذي يُفعل إجراء معيناً.",
        eg: "الجزء من العنوان اللي بيحدد الصفحة المطلوبة."
    },
    {
        term: "Closure Function",
        en: "An anonymous function that executes when a route is accessed.",
        ar: "دالة مجهولة الاسم تُنفذ عند الدخول للرابط.",
        eg: "دالة صغيرة بتتكتب جوه ملف الروت عشان تعمل حاجة سريعة."
    },
    {
        term: "Controller",
        en: "A PHP class that handles application logic and processes requests.",
        ar: "كلاس PHP يعالج منطق التطبيق والطلبات.",
        eg: "ملف كود بيستقبل طلبات اليوزر ويعالجها."
    },
    {
        term: "Artisan",
        en: "Laravel’s command-line tool for generating files and running commands.",
        ar: "أداة سطر الأوامر لتوليد الملفات وتشغيل الأوامر.",
        eg: "أداة لارفيل السحرية لإنشاء الملفات والأوامر."
    },
    {
        term: "Blade Templating Engine",
        en: "Laravel’s built-in template system for dynamic HTML rendering.",
        ar: "نظام القوالب المدمج في Laravel لعرض HTML ديناميكي.",
        eg: "نظام بيخليك تكتب HTML وكود PHP مع بعض بسهولة."
    },
    {
        term: "View",
        en: "The HTML output returned to the user, often generated using Blade.",
        ar: "مخرجات HTML التي تعود للمستخدم.",
        eg: "صفحة الويب النهائية اللي بتظهر لليوزر."
    },
    {
        term: "Middleware",
        en: "A filter that processes HTTP requests before they reach a route or controller.",
        ar: "فلتر يعالج طلبات HTTP قبل وصولها للرابط أو المتحكم.",
        eg: "بوابة تفتيش بتعدي عليها الطلبات قبل ما تدخل الموقع."
    },
    {
        term: "Authentication (auth Middleware)",
        en: "A security layer that checks if a user is logged in before granting access.",
        ar: "طبقة أمان تتحقق من تسجيل دخول المستخدم.",
        eg: "نظام التأكد إن اليوزر مسجل دخول قبل ما يشوف الصفحة."
    },
    {
        term: "Eloquent ORM",
        en: "Laravel’s built-in ORM (Object-Relational Mapping) for interacting with databases using PHP objects.",
        ar: "نظام للتعامل مع قواعد البيانات باستخدام كائنات PHP.",
        eg: "طريقة سهلة للتعامل مع الداتابيز بالكود بدل SQL."
    },
    {
        term: "Migration",
        en: "A version-controlled file that modifies database structure (creates/alters tables).",
        ar: "ملف للتحكم في تعديلات هيكل قاعدة البيانات.",
        eg: "ملف بيكتب فيه تعليمات إنشاء وتعديل الجداول."
    },
    {
        term: "Model",
        en: "A PHP class representing a database table.",
        ar: "كلاس PHP يمثل جدولاً في قاعدة البيانات.",
        eg: "نسخة برمجية من جدول البيانات."
    },
    {
        term: "Factory",
        en: "Generates fake data for testing or seeding.",
        ar: "يولد بيانات وهمية للاختبار.",
        eg: "مصنع بيطلع بيانات مضروبة عشان تجرب بيها الموقع."
    },
    {
        term: "Seeder",
        en: "Populates the database with initial or test data.",
        ar: "يملأ قاعدة البيانات ببيانات أولية أو تجريبية.",
        eg: "أداة لزرع بيانات في الداتابيز."
    },

    // --- Page 70 ---
    {
        term: "Relationship",
        en: "Defines how database tables are connected (e.g., one-to-many).",
        ar: "تحدد كيفية ارتباط جداول قاعدة البيانات.",
        eg: "العلاقات بين الجداول (زي واحد لمتعدد)."
    },
    {
        term: "Query Builder",
        en: "A fluent interface for writing database queries in PHP.",
        ar: "واجهة مرنة لكتابة استعلامات قاعدة البيانات بـ PHP.",
        eg: "طريقة لكتابة أوامر الداتابيز بشكل برمجي وسلس."
    },
    {
        term: "Routing (API Routes)",
        en: "Defines how HTTP requests are handled in an API.",
        ar: "تحدد كيفية معالجة الطلبات في الـ API.",
        eg: "توجيه الروابط الخاصة بتطبيقات الموبايل أو الـ API."
    },
    {
        term: "Controller",
        en: "A PHP class that processes requests and returns responses.",
        ar: "كلاس PHP يعالج الطلبات ويعيد الاستجابات.",
        eg: "المتحكم اللي بياخد الطلب ويرد بالنتيجة."
    },
    {
        term: "CRUD",
        en: "Create, Read, Update, Delete operations in APIs.",
        ar: "عمليات الإنشاء، القراءة، التحديث، والحذف في الـ API.",
        eg: "العمليات الأربعة الأساسية للبيانات في الـ API."
    },
    {
        term: "API Resource",
        en: "Formats model data into structured JSON responses.",
        ar: "تنسيق بيانات النموذج في شكل JSON منظم.",
        eg: "تظبيط شكل البيانات قبل ما تتبعت كـ JSON."
    },
    {
        term: "CRUD",
        en: "Stands for Create, Read, Update, Delete, the four basic operations for managing data in applications.",
        ar: "اختصار للعمليات الأربعة الأساسية لإدارة البيانات.",
        eg: "مصطلح بيشير لأهم 4 عمليات في أي نظام بيانات."
    },
    {
        term: "Form Validation",
        en: "The process of checking user-submitted data to ensure it meets specified rules (e.g., required fields, correct formats).",
        ar: "عملية التحقق من صحة البيانات المدخلة من المستخدم.",
        eg: "مراجعة البيانات عشان نتأكد إنها سليمة وموافقة للشروط."
    },
    {
        term: "Flash Message",
        en: "A temporary notification displayed to users after an action (e.g., success or error messages).",
        ar: "إشعار مؤقت يظهر للمستخدم بعد إجراء معين.",
        eg: "رسالة بتظهر وتختفي زي 'تم الحفظ بنجاح'."
    },
    {
        term: "Image Upload",
        en: "The process of receiving, validating, and storing image files submitted by users, often linking them to database records.",
        ar: "عملية استلام، والتحقق من، وتخزين الصور المرفوعة.",
        eg: "نظام رفع الصور وحفظها في الموقع."
    },
    {
        term: "Blade Layout",
        en: "Laravel’s templating system that allows reusable HTML structures to maintain consistent design across pages.",
        ar: "نظام قوالب يسمح بإعادة استخدام هياكل HTML.",
        eg: "تصميم رئيسي ثابت بنستخدمه في كل الصفحات."
    },
    {
        term: "Template Inheritance",
        en: "A Blade feature that lets child views extend a master layout, avoiding code duplication.",
        ar: "ميزة تسمح للصفحات الفرعية بوراثة التصميم الرئيسي.",
        eg: "نظام الوراثة في التصميم عشان منعيدش الكود."
    },
    {
        term: "@yield",
        en: "A Blade directive that defines a placeholder where content from child views will be inserted.",
        ar: "أمر يحدد مكاناً سيتم إدراج المحتوى فيه.",
        eg: "حجز مكان في التصميم الرئيسي للمحتوى المتغير."
    },
    {
        term: "@section/@show",
        en: "Blade directives used to define and display reusable content blocks in layouts.",
        ar: "أوامر لتعريف وعرض كتل المحتوى القابلة لإعادة الاستخدام.",
        eg: "أوامر بتحدد وتعرض أجزاء معينة من المحتوى."
    },
    {
        term: "@extends",
        en: "A Blade directive that specifies a child view inherits from a parent layout.",
        ar: "أمر يحدد أن الصفحة ترث من تصميم رئيسي.",
        eg: "الأمر اللي بيربط الصفحة الفرعية بالصفحة الأم."
    },
    {
        term: "@parent",
        en: "Used in child views to include content from the parent section before adding new content.",
        ar: "يستخدم لإدراج محتوى القسم الرئيسي قبل إضافة محتوى جديد.",
        eg: "بيجيب المحتوى الأصلي من الصفحة الأم ويزود عليه."
    },
    {
        term: "CSRF Protection",
        en: "Security feature in Laravel that prevents Cross-Site Request Forgery attacks by requiring a token in forms.",
        ar: "ميزة أمان تمنع هجمات تزوير الطلبات عبر المواقع.",
        eg: "حماية للفورم عشان نتأكد إن الطلب جاي من موقعنا."
    },

    // --- Page 71 ---
    {
        term: "XSS (Cross-Site Scripting)",
        en: "A security vulnerability where attackers inject malicious scripts into web pages; prevented in Blade via automatic escaping ({{ }}).",
        ar: "ثغرة أمنية تتيح حقن أكواد خبيثة، ويتم منعها في Blade.",
        eg: "حماية من الكود الخبيث اللي ممكن يتكتب في الموقع."
    },
    {
        term: "DRY (Don’t Repeat Yourself)",
        en: "A coding principle that promotes reusability to minimize redundancy.",
        ar: "مبدأ برمجي (لا تكرر نفسك) لتقليل التكرار.",
        eg: "قاعدة بتقول بلاش تكرر الكود، استخدمه مرة واحدة."
    },
    {
        term: "Laravel UI",
        en: "A package that provides authentication scaffolding with Bootstrap.",
        ar: "حزمة توفر هيكل المصادقة باستخدام Bootstrap.",
        eg: "إضافة بتعملك نظام تسجيل دخول جاهز بتصميم Bootstrap."
    },
    {
        term: "Bootstrap",
        en: "A front-end framework for responsive web design.",
        ar: "إطار عمل للواجهات الأمامية لتصميم متجاوب.",
        eg: "مكتبة تصميم بتخلي الموقع يشتغل حلو على الموبايل والكمبيوتر."
    },
    {
        term: "Authentication",
        en: "Verifying user identity (e.g., login).",
        ar: "التحقق من هوية المستخدم (مثل تسجيل الدخول).",
        eg: "التأكد إن المستخدم هو الشخص اللي بيقول عليه."
    },
    {
        term: "Middleware",
        en: "A filter that checks requests before they reach a route.",
        ar: "فلتر يتحقق من الطلبات قبل وصولها للرابط.",
        eg: "نقطة تفتيش للطلبات."
    },
    {
        term: "Authorization",
        en: "Determining user permissions (e.g., admin access).",
        ar: "تحديد صلاحيات المستخدم (مثل وصول المسؤول).",
        eg: "تحديد مين مسموح له يعمل إيه في الموقع."
    },
    {
        term: "Tailwind CSS",
        en: "A utility-first CSS framework used by Laravel Breeze.",
        ar: "إطار عمل CSS يعتمد على الأدوات المساعدة.",
        eg: "مكتبة تصميم حديثة بتستخدمها لارفيل في التصميمات الجديدة."
    },
    {
        term: "Policies",
        en: "Laravel’s way of defining model-specific authorization rules.",
        ar: "طريقة لتعريف قواعد الصلاحيات الخاصة بالنماذج.",
        eg: "قوانين بتحدد صلاحيات كل يوزر على البيانات."
    },
    {
        term: "Gates",
        en: "General authorization logic checks in Laravel.",
        ar: "فحوصات عامة لمنطق الصلاحيات.",
        eg: "بوابات للتحقق من الصلاحيات العامة في الموقع."
    }
];