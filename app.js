'use strict';

// Interactive browser-local demo. No server API or real booking submission.
const paths = {
  pin:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  chevron:'<path d="m7 10 5 5 5-5"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  user:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  store:'<path d="M4 10v11h16V10M3 3h18l1 6a3 3 0 0 1-5 2 3 3 0 0 1-5 0 3 3 0 0 1-5 0 3 3 0 0 1-5-2ZM9 21v-7h6v7M7 3l-1 6m6-6v6m5-6 1 6"/>',
  tool:'<path d="M14 6a5 5 0 0 0-6 6L2.5 17.5a2.8 2.8 0 0 0 4 4L12 16a5 5 0 0 0 6-6l-3 3-4-4 3-3Z"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  message:'<path d="M21 11a9 9 0 0 1-9 9H3l2-5a9 9 0 1 1 16-4Z"/><path d="M8 10h8m-8 4h5"/>',
  water:'<path d="M3 11h18M5 11V8a3 3 0 0 1 3-3h6m0-3v6m-3-6h6M19 11v4h-6v-4M16 18c-4 4 4 4 0 0Z"/>',
  bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-8Z"/>',
  air:'<rect x="2" y="4" width="20" height="10" rx="3"/><path d="M6 10h12M7 17v3m5-3v5m5-5v3M17 7h1"/>',
  chair:'<path d="M6 11V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6M4 10a2 2 0 0 1 2 2v3h12v-3a2 2 0 1 1 4 0v6H2v-6a2 2 0 0 1 2-2ZM5 18v3m14-3v3"/>',
  clean:'<path d="m15 3-5 10m-4-1 8 4-3 6H2l4-10ZM5 19l2-4m3 5 1-3M18 9v6m-3-3h6M6 3v4M4 5h4"/>',
  paint:'<rect x="3" y="3" width="14" height="6" rx="2"/><path d="M17 6h4v7H10v3M8 16h4v6H8Z"/>',
  appliance:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M4 7h16M7 5h1m3 0h1"/><circle cx="12" cy="14" r="4"/><path d="M8 14c3-3 5 3 8 0"/>',
  bug:'<ellipse cx="12" cy="13" rx="5" ry="7"/><path d="m9 6-2-3m8 3 2-3M7 10H3m14 0h4M7 14H2m15 0h5M8 18l-4 3m12-3 4 3M12 7v13"/>',
  window:'<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M12 3v18M3 12h18M6 7l2-2m-2 5 4-4"/>',
  ceiling:'<path d="m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5"/>',
  leaf:'<path d="M20 3C4 0 0 12 9 17c10 5 13-8 11-14ZM4 22 16 9M9 17V9m0 8h8"/>',
  pool:'<path d="M3 19c3-4 5 4 9 0s6 4 9 0M3 23c3-4 5 4 9 0s6 4 9 0M6 15V5a2 2 0 0 1 4 0m4 10V5a2 2 0 0 1 4 0M6 8h8m-8 5h8"/>',
  tile:'<path d="M3 3h18v18H3ZM3 12h18M12 3v18M3 3l9 9 9-9M3 21l9-9 9 9"/>',
  lock:'<rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v3"/>',
  shield:'<path d="m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6Z"/><path d="M12 7c-6 7-3 10 0 10s6-3 0-10Z"/>',
  wifi:'<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0"/><circle cx="12" cy="20" r="1"/>',
  tank:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 11c0 4 16 4 16 0M4 17c0 4 16 4 16 0"/>',
  metal:'<path d="M3 3h18v18H3ZM7 3v18m5-18v18m5-18v18M3 8h18M3 16h18"/>'
};
function icon(name){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.tool}</svg>`;}
const photoRoot = new URL('.', document.currentScript.src);
const categoryPhoto = {plumbing:'leaking-tap',ac:'ac-remote'};
function photo(name, className, loading='eager'){
  return `<img class="${className}" src="${new URL(name+'.webp',photoRoot).href}" alt="" loading="${loading}" decoding="async" width="640" height="426">`;
}
function paintIcons(root=document){root.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
const categories=[
  {id:'plumbing',name:'Plumbing',group:'repair',terms:'tap leak leaky dripping pipe drain bathroom kitchen toilet sink',items:['Leaking taps & pipes','Blocked sinks & drains','Bathroom fittings']},
  {id:'electrical',name:'Electrical',group:'repair',terms:'power wiring socket lighting lamp switch',items:['Sockets & switches','Lights & fixtures','Electrical fault inspection']},
  {id:'ac',name:'Air conditioning',group:'repair',terms:'ac freon central cooling ventilation filter',items:['AC cleaning & maintenance','Cooling fault inspection','Central air conditioning']},
  {id:'carpentry',name:'Carpentry',group:'repair',terms:'wood furniture bed wardrobe cupboard cabinet assembly',items:['Furniture repair & assembly','Doors & cabinets','Custom carpentry enquiry']},
  {id:'cleaning',name:'Cleaning',group:'care',terms:'normal deep cleaning sofa mattress move dust',items:['Regular home cleaning','Deep cleaning','Move-in / move-out cleaning']},
  {id:'painting',name:'Painting & repairs',group:'improve',terms:'civil wall paint plaster cracks decorating',items:['Interior painting','Wall repairs & preparation','Civil repair enquiry']},
  {id:'appliances',name:'Appliance repair',group:'repair',terms:'washing machine fridge refrigerator oven cooker dishwasher',items:['Washing machines','Refrigerators','Ovens & kitchen appliances'],proposed:true},
  {id:'pests',name:'Pest control',group:'care',terms:'insect bug cockroach ant mosquito rodent',items:['Household pest inspection','Insect treatment enquiry','Rodent control enquiry']},
  {id:'windows',name:'Doors & windows',group:'repair',terms:'glass sliding shutter hinge aluminium aluminum screen',items:['Aluminum doors & windows','Hinges & sliding tracks','Window repair enquiry']},
  {id:'gypsum',name:'Gypsum & ceilings',group:'improve',terms:'board ceiling partition false plasterboard',items:['Gypsum board installation','Ceiling repairs','Partitions & finishing']},
  {id:'gardens',name:'Gardens',group:'care',terms:'gardening lawn plants irrigation trim',items:['Garden maintenance','Plant care','Irrigation enquiry']},
  {id:'pools',name:'Pool care',group:'care',terms:'swimming pool filter pump',items:['Pool cleaning','Pool maintenance','Pool equipment inspection']},
  {id:'flooring',name:'Floors & tiles',group:'improve',terms:'floor tile ceramic grout parquet marble',items:['Tile repairs','Grouting','Flooring installation enquiry'],proposed:true},
  {id:'locks',name:'Locks & security',group:'repair',terms:'locksmith key lock security',items:['Lock replacement','Lock repair','Home security fittings'],proposed:true},
  {id:'waterproofing',name:'Damp & leaks',group:'repair',terms:'roof damp waterproofing moisture sealing balcony',items:['Damp inspection','Roof waterproofing enquiry','Bathroom sealing'],proposed:true},
  {id:'technology',name:'Home technology',group:'repair',terms:'wifi router internet smart home intercom camera',items:['Home Wi-Fi setup','Smart-home setup','Intercom & device installation'],proposed:true},
  {id:'water',name:'Tanks & pumps',group:'care',terms:'water tank pump pressure filter heater',items:['Water tank cleaning','Pump inspection','Water filter maintenance'],proposed:true},
  {id:'metalwork',name:'Metalwork',group:'improve',terms:'iron steel gate railing welding metal',items:['Gates & railings','Metal repairs','Welding enquiry'],proposed:true}
];

// English copy remains the source text; Arabic covers the whole review journey.
const arabic = {
  'New to Contigoo?':'أول مرة تستخدم كونتيجو؟',
  'Need a hand with something at home?':'محتاج مساعدة في البيت؟',
  'Show me home services':'اعرض خدمات المنزل',
  'Skip guide':'تخطّي الجولة',
  'Getting started':'ابدأ مع كونتيجو',
  'Tap Find a service to see the kinds of help available for your home.':'اضغط على «ابحث عن خدمة» وشوف أنواع المساعدة المتاحة لبيتك.',
  'Search for what needs fixing, or choose a service below.':'ابحث عن اللي محتاج يتصلّح، أو اختار خدمة من اللي تحت.',
  'My requests':'طلباتي',
  'Business admin':'إدارة النشاط',
  'Business admin sign in':'تسجيل دخول مسؤول النشاط',
  'Your Contigoo account':'حسابك في كونتيجو',
  'Customer account':'حساب العميل',
  'Create customer account':'إنشاء حساب عميل',
  'Create account':'إنشاء حساب',
  'Follow your service requests.':'تابع طلبات الخدمة الخاصة بك.',
  'Save your details and request history.':'احفظ بياناتك وسجل طلباتك.',
  'Use a customer account to save your details and track service requests.':'استخدم حساب العميل لحفظ بياناتك ومتابعة طلبات الخدمة.',
  'Your name':'اسمك',
  'Password':'كلمة المرور',
  'Customer account creation and sign-in are not connected in this static preview.':'إنشاء حساب العميل وتسجيل الدخول غير متصلين في هذه المعاينة الثابتة.',
  'Account creation is not connected in this preview.':'إنشاء الحساب غير متصل في هذه المعاينة.',
  'Sign in or create an account to manage your service requests.':'سجّل الدخول أو أنشئ حساباً لمتابعة طلبات الخدمة.',
  'Secure workspace for the Contigoo operating team.':'مساحة عمل آمنة لفريق كونتيجو.',
  'Account creation and sign-in are not connected yet. This preview does not collect personal information.':'إنشاء الحساب وتسجيل الدخول غير متصلين بعد. لا تجمع هذه المعاينة أي بيانات شخصية.',
  'Customer sign in':'دخول العميل',
  'Email address':'البريد الإلكتروني',
  'Use a customer account to save your details and track service requests.':'استخدم حساب العميل لحفظ بياناتك ومتابعة طلبات الخدمة.',
  'Customer authentication is not connected in this design preview. No account or request will be created.':'تسجيل دخول العميل غير متصل في معاينة التصميم. لن يتم إنشاء حساب أو طلب.',
  'My service requests':'طلبات الخدمة الخاصة بي',
  'Sign in to follow your service requests and see updates from Contigoo.':'سجّل الدخول لمتابعة طلبات الخدمة ومعرفة تحديثاتها من كونتيجو.',
  'Request history and customer authentication are not connected in this preview.':'سجل الطلبات وتسجيل دخول العملاء غير متصلين في هذه المعاينة.',
  'Private workspace for the one Contigoo business. Manage services, clients, service requests and transaction records.':'مساحة خاصة بنشاط كونتيجو الواحد لإدارة الخدمات والعملاء وطلبات الخدمة وسجلات المعاملات.',
  'Authentication and server access are not connected in this static preview. No credentials are stored or checked here.':'تسجيل الدخول والوصول إلى الخادم غير متصلين في هذه المعاينة الثابتة. لا تُحفظ بيانات الدخول ولا يتم التحقق منها.',
  'One business · customer services':'نشاط واحد · خدمات للعملاء',
  'Amira Hassan':'أميرة حسن',
  'Omar Saleh':'عمر صالح',
  'Mariam Adel':'مريم عادل',
  '4 service requests':'٤ طلبات خدمة',
  '2 service requests':'طلبا خدمة',
  '1 service request':'طلب خدمة واحد',
  'Service requests':'طلبات الخدمة',
  'SR-1048 · Plumbing':'طلب ١٠٤٨ · سباكة',
  'SR-1047 · Cleaning':'طلب ١٠٤٧ · تنظيف',
  'SR-1046 · Air conditioning':'طلب ١٠٤٦ · تكييف',
  'Today, 10:30':'اليوم، ١٠:٣٠',
  'Tomorrow, 09:00':'غداً، ٠٩:٠٠',
  'Sample payment-status records only. No payment is processed.':'سجلات حالة دفع تجريبية فقط. لا تتم معالجة أي مدفوعات.',
  'Admin sign in':'دخول المسؤول',
  'Username':'اسم المستخدم',
  'Password':'كلمة المرور',
  'Sign in is not connected in this preview.':'تسجيل الدخول غير متصل في هذه المعاينة.',
  'Open sample admin dashboard':'افتح لوحة الإدارة التجريبية',
  'Sample data · local preview only':'بيانات تجريبية · معاينة محلية فقط',
  'Overview':'نظرة عامة',
  'Requests':'الطلبات',
  'Services':'الخدمات',
  'Clients':'العملاء',
  'Transactions':'المعاملات',
  'Active requests':'طلبات نشطة',
  'Awaiting review':'بانتظار المراجعة',
  'Registered clients':'العملاء المسجلون',
  'Recent service requests':'طلبات الخدمة الأخيرة',
  'Customer':'عميل',
  'Service':'الخدمة',
  'Status':'الحالة',
  'Payment':'الدفع',
  'Scheduled':'مجدول',
  'In progress':'قيد التنفيذ',
  'New':'جديد',
  'Paid':'مدفوع',
  'Unpaid':'غير مدفوع',
  'Mark scheduled':'جدولة الطلب',
  'Mark complete':'إنهاء الطلب',
  'Available':'متاحة',
  'Paused':'متوقفة',
  'All services are managed by one Contigoo business.':'تدير شركة كونتيجو الواحدة كل الخدمات.',
  'Admin sections':'أقسام الإدارة',
  'Service catalogue':'دليل الخدمات',
  'Service transactions':'معاملات الخدمات',
  'Complete':'مكتمل',
  'Contigoo admin':'إدارة كونتيجو',
  'Back to admin sign in':'العودة إلى دخول المسؤول',
  'Back to account options':'العودة إلى خيارات الحساب',
  'What’s happening at home?':'إيه اللي محتاج مساعدة في البيت؟',
  'Something’s leaking':'فيه حاجة بتسرّب ميّه',
  'The room won’t cool down':'الأوضة مش بتبرد',
  'Browse all services':'تصفّح كل الخدمات',
  'Language':'اللغة', 'Auto':'تلقائي', 'Auto (device language)':'تلقائي (لغة الجهاز)',
  'Skip to services':'انتقل إلى الخدمات', 'Contigoo home':'كونتيجو — الرئيسية',
  'A little help. A happier home.':'مساعدة بسيطة، وبيت أسعد.',
  'YOUR NEIGHBOURHOOD':'منطقتك', 'Choose your area':'اختر منطقتك',
  'TAKE CARE OF YOUR HAPPY PLACE':'اهتم بالمكان اللي بتحبه',
  'Home needs a hand?':'بيتك محتاج مساعدة؟', 'We’re here to help.':'إحنا هنا علشانك.',
  'From a leaky tap to a fresh start.':'من حنفية بتسرّب لتجديد بيتك.',
  'Find the right help for your home.':'اعثر على المساعدة المناسبة لبيتك.',
  'Find a service':'ابحث عن خدمة', 'Made for the homes we love.':'علشان البيوت اللي بنحبها.',
  'Little fixes.':'إصلاحات بسيطة.', 'Big relief.':'راحة كبيرة.',
  'A HELPING HAND, ROOM BY ROOM':'مساعدة في كل ركن من بيتك',
  'What can we help with?':'نقدر نساعدك في إيه؟', 'Explore your home':'اكتشف خدمات بيتك',
  'Search household services':'ابحث عن خدمات المنزل',
  'Try “leaky tap” or “air conditioning”':'جرّب «تسريب حنفية» أو «تكييف»', 'Search':'بحث',
  'Filter categories':'تصفية الأقسام', 'All services':'كل الخدمات', 'Repairs':'إصلاحات',
  'Home care':'العناية بالمنزل', 'Improvements':'تجديدات',
  'Let’s try another word':'جرّب كلمة تانية',
  'Try a room, a repair, or a service such as plumbing.':'ابحث باسم غرفة أو مشكلة أو خدمة زي السباكة.',
  'Show all services':'اعرض كل الخدمات', 'Show fewer categories':'اعرض أقسام أقل',
  'Find what your home needs. Service availability will depend on your area.':'اعثر على احتياجات بيتك. توفر الخدمات هيعتمد على منطقتك.',
  'Not sure where to start?':'مش عارف تبدأ منين؟',
  'Tell us what needs fixing. We’ll help you describe it.':'قول لنا إيه اللي محتاج يتصلّح، وهنساعدك توصف المشكلة.',
  'Describe the problem':'اوصف المشكلة',
  'Interactive design preview · No bookings or accounts are created.':'معاينة تفاعلية للتصميم · لا يتم إنشاء حجوزات أو حسابات.',
  'Main navigation':'التنقل الرئيسي', 'Home':'الرئيسية', 'Services':'الخدمات',
  'My requests':'طلباتي', 'Account':'الحساب', 'Close dialog':'أغلق النافذة',
  'Help, closer to home.':'المساعدة أقرب لبيتك.',
  'Choose the neighbourhood you’re browsing for. You can change it whenever you need.':'اختر المنطقة اللي بتدور فيها على خدمة. تقدر تغيّرها في أي وقت.',
  'City or neighbourhood':'المدينة أو المنطقة', 'e.g. Maadi, Cairo':'مثال: المعادي، القاهرة',
  'An area is enough for now. No full address needed.':'اسم المنطقة كفاية دلوقتي، مش محتاجين عنوانك بالتفصيل.',
  'Use this area':'اختَر المنطقة دي',
  'This preview remembers your area only while this page is open. Service availability is not connected yet.':'المعاينة بتحتفظ بمنطقتك طول ما الصفحة مفتوحة بس. توفر الخدمات لسه مش متصل.',
  'Please enter a city or neighbourhood.':'اكتب اسم المدينة أو المنطقة.',
  'A little attention makes a big difference. Explore help with:':'اهتمام بسيط يفرق كتير. اكتشف المساعدة في:',
  'Request help':'اطلب مساعدة', 'Suggested category for review.':'قسم مقترح للمراجعة.',
  'Preview only. Service availability and prices are not live.':'دي معاينة بس. توفر الخدمات والأسعار لسه مش متاحين فعليًا.',
  'What’s happening at home?':'إيه المشكلة في البيت؟',
  'Tell us what needs attention. A short description is a great place to start.':'قول لنا إيه اللي محتاج اهتمام. وصف بسيط بداية كويسة.',
  'For example: the kitchen tap keeps dripping, even when it’s closed.':'مثال: حنفية المطبخ بتسرّب حتى وهي مقفولة.',
  'Continue':'متابعة', 'Use an example for this preview. No request will be sent.':'استخدم مثال في المعاينة. مش هيتبعت أي طلب.',
  'Please add a little more detail (at least 8 characters).':'اكتب تفاصيل أكتر شوية (٨ أحرف على الأقل).',
  'Your problem description is kept while you continue.':'وصف المشكلة محفوظ وإنت بتكمّل الخطوات.',
  'Back to your request':'ارجع لطلبك', 'Welcome back.':'أهلًا برجوعك.',
  'Sign in':'تسجيل الدخول',
  'Back to account options':'العودة إلى خيارات الحساب',
  'Continue with your {category} request.':'كمّل طلبك في قسم {category}.',
  'After signing in, you would continue your {category} request.':'بعد تسجيل الدخول، هتكمّل طلبك في قسم {category}.',
  'After creating an account, you would continue your {category} request.':'بعد إنشاء حساب، هتكمّل طلبك في قسم {category}.',
  'After creating an account, you would continue with the problem you described.':'بعد إنشاء حساب، هتكمّل طلب المساعدة للمشكلة اللي وصفتها.',
  'After creating an account, you would be able to manage service requests and product orders.':'بعد إنشاء حساب، هتقدر تدير طلبات الخدمات والمنتجات.',
  'Explore {category}':'اكتشف {category}', 'Explore all {count} categories':'اكتشف كل الأقسام ({count})',
  '{total} categories found. {shown} shown.':'تم العثور على {total} قسم. المعروض {shown}.',
  'Browsing for {area}':'الخدمات في {area}',
  'Following your device language: {language}.':'اللغة حسب جهازك: {language}.',
  'Selected language: {language}.':'اللغة المختارة: {language}.'
  ,'Demo price':'السعر التجريبي','Quote only':'السعر عند الطلب','Paused in this demo':'متوقفة في المعاينة'
  ,'Demo data stays in this browser only. No real service request is sent.':'البيانات التجريبية محفوظة في هذا المتصفح فقط. لن يُرسل طلب خدمة حقيقي.'
  ,'Demo accounts and requests stay in this browser only.':'الحسابات والطلبات التجريبية محفوظة في هذا المتصفح فقط.'
  ,'Choose a service yourself in the next step. AI matching is not connected in this demo.':'اختر الخدمة بنفسك في الخطوة التالية. المطابقة بالذكاء الاصطناعي غير متصلة في هذه المعاينة.'
  ,'Edit profile':'تعديل الملف الشخصي','Save your name and area.':'احفظ اسمك ومنطقتك.','New service request':'طلب خدمة جديد'
  ,'Choose a category and describe the problem.':'اختر قسمًا ووصف المشكلة.','Interactive demo workspace.':'مساحة إدارة تجريبية تفاعلية.'
  ,'Sign out':'تسجيل الخروج','Use a demo-only password. This account stays on this device.':'استخدم كلمة مرور تجريبية فقط. هذا الحساب يبقى على هذا الجهاز.'
  ,'An account with this email already exists on this device.':'يوجد حساب بهذا البريد على هذا الجهاز.'
  ,'Email or password is not correct for this demo account.':'البريد أو كلمة المرور غير صحيحين لهذا الحساب التجريبي.'
  ,'Browser storage is unavailable. Try a normal browser window.':'تخزين المتصفح غير متاح. جرّب نافذة عادية.'
  ,'requests':'طلبات','Payment record':'سجل الدفع','Unrecorded':'غير مسجل','Recorded':'مسجل','Settled':'تمت التسوية','Void':'ملغي'
  ,'No requests yet. Choose a service to begin.':'لا توجد طلبات بعد. اختر خدمة لتبدأ.','Your name':'اسمك','Save changes':'حفظ التغييرات'
  ,'Profile saved.':'تم حفظ الملف الشخصي.','Choose a service':'اختر خدمة','Save demo request':'حفظ الطلب التجريبي'
  ,'This service is paused in the demo.':'هذه الخدمة متوقفة في المعاينة.','Demo request saved.':'تم حفظ الطلب التجريبي.'
  ,'Open demo admin':'افتح لوحة الإدارة التجريبية'
  ,'Demo admin access does not check or store credentials. Use the protected web app for real authentication.':'دخول الإدارة التجريبي لا يتحقق من بيانات الدخول ولا يخزنها. استخدم تطبيق الويب المحمي للمصادقة الحقيقية.'
  ,'Interactive demo data is stored in this browser only. This is not protected admin access.':'البيانات التجريبية التفاعلية محفوظة في هذا المتصفح فقط. هذا ليس دخول إدارة محميًا.'
  ,'Available services':'خدمات متاحة','Registered clients':'عملاء مسجلون','Changes here affect requests in this browser demo only.':'التغييرات هنا تؤثر على الطلبات التجريبية في هذا المتصفح فقط.'
  ,'Clients':'العملاء','No demo clients yet.':'لا يوجد عملاء تجريبيون بعد.','Manual records only. No payment is processed.':'سجلات يدوية فقط. لا تتم معالجة أي مدفوعات.'
  ,'No transactions yet.':'لا توجد معاملات بعد.','Service request':'طلب خدمة','Choose a request':'اختر طلبًا','Amount (EGP)':'المبلغ (جنيه)','Note':'ملاحظة','Record transaction':'سجل المعاملة'
  ,'Demo price saved.':'تم حفظ السعر التجريبي.','Transaction recorded in demo.':'تم تسجيل المعاملة التجريبية.','No demo requests yet.':'لا توجد طلبات تجريبية بعد.'
  ,'Status':'الحالة','Scheduled':'مجدول','Cancelled':'ملغي','Overview':'نظرة عامة','Requests':'الطلبات','Transactions':'المعاملات','Admin sections':'أقسام الإدارة'
  ,'This demo remembers your area on this device only.':'المعاينة تحفظ منطقتك على هذا الجهاز فقط.'
  ,'Interactive demo · Data stays in this browser; no real bookings or payments.':'معاينة تفاعلية · البيانات في هذا المتصفح فقط، ولا توجد حجوزات أو مدفوعات حقيقية.'
  ,'Download my demo data':'تنزيل بياناتي التجريبية','Delete this demo account':'حذف هذا الحساب التجريبي'
  ,'Delete this demo account and its requests from this browser?':'هل تريد حذف هذا الحساب وطلباته التجريبية من هذا المتصفح؟'
  ,'Demo account deleted.':'تم حذف الحساب التجريبي.'
  ,'Choose the exact service you need.':'اختر الخدمة المحددة التي تحتاجها.'
  ,'Specific service':'الخدمة المحددة'
  ,'Select a service in this category':'اختر خدمة من هذا القسم'
  ,'Edit client':'تعديل العميل'
  ,'Client details saved.':'تم حفظ بيانات العميل.'
  ,'Transaction status updated.':'تم تحديث حالة المعاملة.'
  ,'Enter a valid demo price or leave it blank for a quote.':'أدخل سعرًا تجريبيًا صحيحًا أو اتركه فارغًا لتحديد السعر لاحقًا.'
  ,'EGP':'ج.م'
};
const arabicCatalogue = {
  plumbing:['السباكة',['إصلاح تسريب الحنفيات والمواسير','تسليك الأحواض والصرف','تركيبات الحمام'],'حنفية حنفيات حنفية تسريب مواسير صرف سباك مطبخ حمام'],
  electrical:['الكهرباء',['البرايز والمفاتيح','الإضاءة والنجف','فحص أعطال الكهرباء'],'كهربائي كهرباء نور لمبة اسلاك برايز'],
  ac:['التكييف',['تنظيف وصيانة التكييف','فحص أعطال التبريد','التكييف المركزي'],'تكييف مكيف تبريد فريون فلتر'],
  carpentry:['النجارة',['إصلاح وتجميع الأثاث','الأبواب والدواليب','استفسار عن نجارة حسب الطلب'],'نجار خشب اثاث سرير دولاب باب'],
  cleaning:['التنظيف',['تنظيف منزلي دوري','تنظيف عميق','تنظيف قبل الانتقال أو بعده'],'تنظيف نظافة كنب سجاد مراتب'],
  painting:['الدهانات والترميم',['دهانات داخلية','إصلاح وتجهيز الحوائط','استفسار عن أعمال الترميم'],'نقاش دهان دهانات حائط شروخ ترميم'],
  appliances:['إصلاح الأجهزة',['الغسالات','الثلاجات','الأفران وأجهزة المطبخ'],'غسالة ثلاجة فرن بوتاجاز اجهزة'],
  pests:['مكافحة الحشرات',['فحص الحشرات المنزلية','استفسار عن معالجة الحشرات','استفسار عن مكافحة القوارض'],'حشرات صراصير نمل ناموس فئران'],
  windows:['الأبواب والشبابيك',['أبواب وشبابيك الألومنيوم','المفصلات والمجاري المنزلقة','استفسار عن إصلاح الشبابيك'],'شباك زجاج باب الومنيوم الوميتال مفصلة'],
  gypsum:['الجبس والأسقف',['تركيب الجبس بورد','إصلاح الأسقف','القواطيع والتشطيبات'],'جبس سقف اسقف قواطيع تشطيب'],
  gardens:['الحدائق',['صيانة الحدائق','العناية بالنباتات','استفسار عن الري'],'جنينة حديقة زرع نباتات ري'],
  pools:['العناية بالمسابح',['تنظيف المسابح','صيانة المسابح','فحص معدات المسابح'],'مسبح حمام سباحة فلتر مضخة'],
  flooring:['الأرضيات والبلاط',['إصلاح البلاط','ملء فواصل البلاط','استفسار عن تركيب الأرضيات'],'ارضية ارضيات بلاط سيراميك رخام باركيه'],
  locks:['الأقفال والأمان',['تغيير الأقفال','إصلاح الأقفال','تركيبات أمان المنزل'],'قفل كالون مفتاح امان'],
  waterproofing:['الرطوبة والتسريبات',['فحص الرطوبة','استفسار عن عزل الأسطح','عزل فواصل الحمام'],'عزل رطوبة تسريب سطح شرفة'],
  technology:['تقنيات المنزل',['إعداد الواي فاي المنزلي','إعداد المنزل الذكي','تركيب الإنتركم والأجهزة'],'انترنت واي فاي راوتر انتركم كاميرا'],
  water:['الخزانات والمضخات',['تنظيف خزانات المياه','فحص المضخات','صيانة فلاتر المياه'],'خزان مضخة موتور مياه فلتر سخان'],
  metalwork:['الأعمال المعدنية',['البوابات والدرابزين','إصلاح المعادن','استفسار عن اللحام'],'حداد حديد بوابة درابزين لحام']
};
for (const category of categories) {
  const [name,items]=arabicCatalogue[category.id];
  arabic[category.name]=name;
  category.items.forEach((item,index)=>{arabic[item]=items[index];});
}
const languageStorageKey='contigoo.preview.language';
let languageMode='auto';
try { const saved=localStorage.getItem(languageStorageKey);if(['auto','ar','en'].includes(saved))languageMode=saved; } catch { /* Storage may be unavailable in private/restricted browsing. */ }
function detectedLanguage(){
  for(const value of navigator.languages?.length?navigator.languages:[navigator.language]){
    const base=String(value||'').toLowerCase().split('-')[0];
    if(base==='ar'||base==='en')return base;
  }
  return 'en';
}
let language=languageMode==='auto'?detectedLanguage():languageMode;
function t(text,values={}){
  let result=language==='ar'?(arabic[text]||text):text;
  for(const [key,value] of Object.entries(values))result=result.replaceAll(`{${key}}`,String(value));
  return result;
}
const originalText=new WeakMap();
const originalAttributes=new WeakMap();
function localize(root=document.body){
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node=walker.currentNode;
    if(node.parentElement.closest('script,style,svg,textarea,#locationLabel,#languageStatus'))continue;
    if(!originalText.has(node))originalText.set(node,node.nodeValue);
    const original=originalText.get(node);
    node.nodeValue=original.replace(/\S[\s\S]*\S|\S/,text=>t(text));
  }
  root.querySelectorAll('[placeholder],[aria-label]').forEach(element=>{
    if(!originalAttributes.has(element))originalAttributes.set(element,Object.fromEntries(['placeholder','aria-label'].filter(name=>element.hasAttribute(name)).map(name=>[name,element.getAttribute(name)])));
    for(const [name,value] of Object.entries(originalAttributes.get(element)))element.setAttribute(name,t(value));
  });
}
function normalizeSearch(value){return value.toLowerCase().normalize('NFKD').replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');}
let activeView='';
let adminSection='overview';
let editingClientId='';
let customerAccountMode='login';
function applyLanguage(){
  language=languageMode==='auto'?detectedLanguage():languageMode;
  document.documentElement.lang=language;
  document.documentElement.dir=language==='ar'?'rtl':'ltr';
  document.title=language==='ar'?'كونتيجو · بيتك في أيد أمينة':'Contigoo · Feel at home';
  document.querySelector('meta[name="description"]').content=language==='ar'?'كونتيجو — مساعدة لكل احتياجات بيتك.':'Contigoo — a little help for everything at home.';
  localize();
  updateGuideTip();
  document.querySelectorAll('[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===languageMode)));
  document.querySelectorAll('[data-sheet-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.sheetLanguage===language)));
  $('#languageStatus').textContent=t(languageMode==='auto'?'Following your device language: {language}.':'Selected language: {language}.',{language:language==='ar'?'العربية':'English'});
  $('#locationLabel').textContent=state.location||t('Choose your area');
  if(toastContent&&!$('#toast').hidden)$('#toast').textContent=t(toastContent.message,toastContent.values);
  renderCategories();
  if(sheet.open){
    const draftArea=$('#area')?.value;
    const draftProblem=$('#problem')?.value;
    const draftAdminUsername=$('#adminUsername')?.value;
    const draftAdminPassword=$('#adminPassword')?.value;
    const draftCustomerEmail=$('#customerEmail')?.value;
    const draftCustomerName=$('#customerName')?.value;
    const draftCustomerPassword=$('#customerPassword')?.value;
    const draftDemoCategory=$('#demoCategory')?.value;
    const draftDemoService=$('#demoService')?.value;
    const draftDemoArea=$('#demoArea')?.value;
    const draftDemoDescription=$('#demoDescription')?.value;
    const draftProfileName=$('#profileName')?.value;
    const draftProfileArea=$('#profileArea')?.value;
    const draftClientName=$('#clientEditName')?.value;
    const draftClientArea=$('#clientEditArea')?.value;
    if(activeView==='location')openLocation();
    else if(activeView==='category')openCategory(state.selectedCategory.id);
    else if(activeView==='problem')openProblem();
    else if(activeView==='account')openAccount();
    else if(activeView==='customerAccount')openCustomerAccount(customerAccountMode);
    else if(activeView==='adminSignIn')openAdminSignIn();
    else if(activeView==='adminPanel')openAdminDashboard(adminSection);
    else if(activeView==='customerRequests')openCustomerRequests();
    else if(activeView==='customerProfile')openCustomerProfile();
    else if(activeView==='requestForm')openRequestForm();
    if(draftArea!==undefined&&$('#area'))$('#area').value=draftArea;
    if(draftProblem!==undefined&&$('#problem'))$('#problem').value=draftProblem;
    if(draftAdminUsername!==undefined&&$('#adminUsername'))$('#adminUsername').value=draftAdminUsername;
    if(draftAdminPassword!==undefined&&$('#adminPassword'))$('#adminPassword').value=draftAdminPassword;
    if(draftCustomerEmail!==undefined&&$('#customerEmail'))$('#customerEmail').value=draftCustomerEmail;
    if(draftCustomerName!==undefined&&$('#customerName'))$('#customerName').value=draftCustomerName;
    if(draftCustomerPassword!==undefined&&$('#customerPassword'))$('#customerPassword').value=draftCustomerPassword;
    if(draftDemoCategory!==undefined&&$('#demoCategory')){$('#demoCategory').value=draftDemoCategory;$('#demoCategory').dispatchEvent(new Event('change'));}
    if(draftDemoService!==undefined&&$('#demoService')){$('#demoService').value=draftDemoService;$('#demoService').dispatchEvent(new Event('change'));}
    if(draftDemoArea!==undefined&&$('#demoArea'))$('#demoArea').value=draftDemoArea;
    if(draftDemoDescription!==undefined&&$('#demoDescription'))$('#demoDescription').value=draftDemoDescription;
    if(draftProfileName!==undefined&&$('#profileName'))$('#profileName').value=draftProfileName;
    if(draftProfileArea!==undefined&&$('#profileArea'))$('#profileArea').value=draftProfileArea;
    if(draftClientName!==undefined&&$('#clientEditName'))$('#clientEditName').value=draftClientName;
    if(draftClientArea!==undefined&&$('#clientEditArea'))$('#clientEditArea').value=draftClientArea;
  }
}

const state={filter:'all',query:'',expanded:false,location:'',intent:'account',selectedCategory:null,selectedServiceIndex:'',problem:''};
const demoKey='contigoo.customerDemo.v1';
const demoSessionKey='contigoo.customerDemo.current';
let demo={accounts:[],requests:[],services:Object.fromEntries(categories.map(category=>[category.id,{active:true,price:''}])),transactions:[]};
try{
  const saved=JSON.parse(localStorage.getItem(demoKey)||'null');
  if(saved&&Array.isArray(saved.accounts)&&Array.isArray(saved.requests)&&saved.services&&Array.isArray(saved.transactions))demo=saved;
}catch{}
demo.nextReference=Math.max(Number(demo.nextReference)||1001,1001,...demo.requests.map(item=>(Number(String(item.reference||'').replace(/^D-/,''))||1000)+1));
let currentEmail='';
try{currentEmail=localStorage.getItem(demoSessionKey)||'';}catch{}
state.location=demo.accounts.find(account=>account.email===currentEmail)?.area||'';
function saveDemo(){try{localStorage.setItem(demoKey,JSON.stringify(demo));localStorage.setItem(demoSessionKey,currentEmail);return true;}catch{return false;}}
function currentCustomer(){return demo.accounts.find(account=>account.email===currentEmail)||null;}
function demoService(id){return demo.services[id]||{active:true,price:''};}
function demoReference(){return 'D-'+String(demo.nextReference++);}
function demoId(){return crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random().toString(36).slice(2);}
async function passwordHash(password,salt){
  const raw=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:120000,hash:'SHA-256'},raw,256);
  return Array.from(new Uint8Array(bits),byte=>byte.toString(16).padStart(2,'0')).join('');
}
const $=s=>document.querySelector(s);
const sheet=$('#sheet');
let returnFocus=null;
let openingControl=null;
let toastTimer;
let toastContent=null;
// Safari touch clicks need not focus buttons. Remember the actual opener.
document.addEventListener('click',event=>{
  if(!sheet.open)openingControl=event.target.closest('button,a')||openingControl;
},true);

function renderCategories(){
  const matching=categories.filter(c=>(state.filter==='all'||c.group===state.filter)&&normalizeSearch(state.query).trim().split(/\s+/).every(word=>normalizeSearch(`${c.name} ${c.terms} ${c.items.join(' ')} ${arabicCatalogue[c.id].flat().join(' ')}`).includes(word)));
  const visible=state.expanded||state.query||state.filter!=='all'?matching:matching.slice(0,6);
  $('#categoryGrid').innerHTML=visible.map(c=>`<button class="category-card" data-category="${c.id}" aria-label="${escapeHTML(t('Explore {category}',{category:t(c.name)}))}">${photo(categoryPhoto[c.id]||c.id,"category-photo","lazy")}<span class="category-name">${t(c.name)}</span></button>`).join('');
  $('#emptySearch').hidden=matching.length!==0;
  $('#searchStatus').textContent=t('{total} categories found. {shown} shown.',{total:matching.length,shown:visible.length});
  const all=$('#allCategories');all.hidden=!!state.query||state.filter!=='all';
  all.innerHTML=state.expanded?`${t('Show fewer categories')} ${icon('chevron')}`:`${t('Explore all {count} categories',{count:categories.length})} ${icon('plus')}`;
  all.setAttribute('aria-expanded',String(state.expanded));
}
function show(content){
  if(!sheet.open)returnFocus=openingControl||document.activeElement;
  sheet.classList.toggle('admin-open',activeView==='adminPanel');
  $('#sheetContent').innerHTML=content;
  const heading=$('#sheetContent h2');
  if(heading)heading.id='sheetTitle';
  localize(sheet);
  paintIcons(sheet);
  sheet.querySelectorAll('input,textarea').forEach(field=>field.addEventListener('input',()=>field.setCustomValidity('')));
  if(!sheet.open)sheet.showModal();
  sheet.scrollTop=0;
  $('#closeSheet').focus();
}
function close(){sheet.close();}
sheet.addEventListener('close',()=>{
  const target=returnFocus?.isConnected&&returnFocus!==document.body?returnFocus:$('#navServices');
  target.focus({preventScroll:true});openingControl=null;
});
sheet.addEventListener('click',e=>{if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}});
$('#closeSheet').addEventListener('click',close);
function toast(message,values={}){clearTimeout(toastTimer);toastContent={message,values};$('#toast').textContent=t(message,values);$('#toast').hidden=false;toastTimer=setTimeout(()=>{$('#toast').hidden=true;toastContent=null;},4500);}
function openLocation(){
  activeView='location';
  show(`${photo("neighbourhood","sheet-photo")}<h2>Help, closer to home.</h2><p class="intro">Choose the neighbourhood you’re browsing for. You can change it whenever you need.</p><form id="locationForm"><label class="field-label" for="area">City or neighbourhood</label><input class="field" id="area" name="area" placeholder="e.g. Maadi, Cairo" maxlength="60" value="${escapeHTML(state.location)}" autocomplete="off" required><p class="sheet-caption">An area is enough for now. No full address needed.</p><button class="primary-button sheet-full" type="submit">Use this area ${icon('check')}</button></form><p class="preview-note">${t('This demo remembers your area on this device only.')}</p>`);
  $('#locationForm').addEventListener('submit',e=>{e.preventDefault();const value=$('#area').value.trim();if(!value){$('#area').setCustomValidity(t('Please enter a city or neighbourhood.'));$('#area').reportValidity();return;}state.location=value;$('#locationLabel').textContent=value;close();toast('Browsing for {area}',{area:value});});
  $('#area').addEventListener('input',()=>$('#area').setCustomValidity(''));
}
function openCategory(id){
  activeView='category';
  const category=categories.find(c=>c.id===id);if(!category)return;
  state.selectedCategory=category;state.selectedServiceIndex='';state.intent='service';
  const service=demoService(id);
  show(`${photo(categoryPhoto[category.id]||category.id,"sheet-photo")}<h2>${category.name}</h2><p class="intro">${t('Choose the exact service you need.')}</p><ul class="service-list">${category.items.map((item,index)=>`<li><button type="button" class="service-option" data-service-index="${index}" ${service.active?'':'disabled'}>${icon('check')}<span>${t(item)}</span></button></li>`).join('')}</ul>${service.price?`<p class="sheet-caption">${t('Demo price')}: ${escapeHTML(service.price)} EGP</p>`:''}<button class="primary-button sheet-full" id="requestService" ${service.active?'':'disabled'}>${service.active?`${t('Request help')} ${icon('tool')}`:t('Paused in this demo')}</button><p class="preview-note">${t('Demo data stays in this browser only. No real service request is sent.')}</p>`);
  sheet.querySelectorAll('[data-service-index]').forEach(button=>button.addEventListener('click',()=>{state.selectedServiceIndex=button.dataset.serviceIndex;currentCustomer()?openRequestForm():openAccount();}));
  $('#requestService').addEventListener('click',()=>currentCustomer()?openRequestForm():openAccount());
}
function openProblem(){
  activeView='problem';
  state.intent='problem';state.selectedCategory=null;
  show(`${photo("describe-repair","sheet-photo")}<h2>What’s happening at home?</h2><p class="intro">Tell us what needs attention. A short description is a great place to start.</p><form id="problemForm"><label class="field-label" for="problem">Describe the problem</label><textarea class="field" id="problem" minlength="8" maxlength="500" required placeholder="For example: the kitchen tap keeps dripping, even when it’s closed.">${escapeHTML(state.problem)}</textarea><button class="primary-button sheet-full" type="submit">Continue</button></form><p class="preview-note">${t('Choose a service yourself in the next step. AI matching is not connected in this demo.')}</p>`);
  $('#problemForm').addEventListener('submit',e=>{e.preventDefault();const value=$('#problem').value.trim();if(value.length<8){$('#problem').setCustomValidity(t('Please add a little more detail (at least 8 characters).'));$('#problem').reportValidity();return;}state.problem=value;currentCustomer()?openRequestForm():openAccount();});
  $('#problem').addEventListener('input',()=>$('#problem').setCustomValidity(''));
}
function openAccount(){
  activeView='account';
  const customer=currentCustomer();
  if(customer){
    show(`<h2>${t('Your Contigoo account')}</h2><p class="intro">${escapeHTML(customer.name)} · ${escapeHTML(customer.email)}</p><div class="account-actions"><button class="option" id="accountRequests">${icon('message')}<span><strong>${t('My service requests')}</strong><small>${t('Follow your service requests.')}</small></span></button><button class="option" id="accountProfile">${icon('user')}<span><strong>${t('Edit profile')}</strong><small>${t('Save your name and area.')}</small></span></button><button class="option" id="accountNewRequest">${icon('plus')}<span><strong>${t('New service request')}</strong><small>${t('Choose a category and describe the problem.')}</small></span></button><button class="option" id="adminEntry">${icon('lock')}<span><strong>${t('Business admin')}</strong><small>${t('Interactive demo workspace.')}</small></span></button></div><button class="secondary-button sheet-full" id="customerExport">${t('Download my demo data')}</button><button class="secondary-button sheet-full" id="customerSignOut">${t('Sign out')}</button><button class="text-button sheet-full" id="customerDelete">${t('Delete this demo account')}</button><p class="preview-note">${t('Demo data stays in this browser only. No real service request is sent.')}</p>`);
    $('#accountRequests').addEventListener('click',openCustomerRequests);
    $('#accountProfile').addEventListener('click',openCustomerProfile);
    $('#accountNewRequest').addEventListener('click',()=>{state.intent='account';openRequestForm();});
    $('#adminEntry').addEventListener('click',openAdminSignIn);
    $('#customerExport').addEventListener('click',()=>{const requests=demo.requests.filter(item=>item.customerId===customer.id);const ids=new Set(requests.map(item=>item.id));const data={customer:{name:customer.name,email:customer.email,area:customer.area},requests,transactions:demo.transactions.filter(item=>ids.has(item.requestId))};const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=url;link.download='contigoo-demo-data.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
    $('#customerSignOut').addEventListener('click',()=>{currentEmail='';saveDemo();openAccount();});
    $('#customerDelete').addEventListener('click',()=>{if(!confirm(t('Delete this demo account and its requests from this browser?')))return;const ids=new Set(demo.requests.filter(item=>item.customerId===customer.id).map(item=>item.id));demo.requests=demo.requests.filter(item=>item.customerId!==customer.id);demo.transactions=demo.transactions.filter(item=>!ids.has(item.requestId));demo.accounts=demo.accounts.filter(item=>item.id!==customer.id);currentEmail='';saveDemo();openAccount();toast('Demo account deleted.');});
    return;
  }
  const context=state.intent==='service'?t('Continue with your {category} request.',{category:language==='ar'?t(state.selectedCategory.name):state.selectedCategory.name.toLowerCase()}):state.intent==='problem'?'Your problem description is kept while you continue.':'Find home services, follow your requests, or access business administration.';
  show(`${state.intent==='service'||state.intent==='problem'?'<button class="back-button" id="backToIntent">Back to your request</button>':''}<h2>Your Contigoo account</h2><p class="intro">${escapeHTML(context)}</p><div class="account-actions"><button class="option" id="customerAccount">${icon('user')}<span><strong>Customer sign in</strong><small>Follow your service requests.</small></span></button><button class="option" id="customerRegister">${icon('plus')}<span><strong>Create customer account</strong><small>Save your details and request history.</small></span></button><button class="option" id="adminEntry">${icon('lock')}<span><strong>Business admin</strong><small>${t('Interactive demo workspace.')}</small></span></button></div><p class="preview-note">${t('Demo accounts and requests stay in this browser only.')}</p>`);
  $('#backToIntent')?.addEventListener('click',()=>state.intent==='service'?openCategory(state.selectedCategory.id):openProblem());
  $('#customerAccount').addEventListener('click',()=>openCustomerAccount('login'));
  $('#customerRegister').addEventListener('click',()=>openCustomerAccount('register'));
  $('#adminEntry').addEventListener('click',openAdminSignIn);
}
function openCustomerAccount(mode='login'){
  activeView='customerAccount';
  customerAccountMode=mode;
  const registering=mode==='register';
  show(`<h2>${registering?'Create customer account':'Customer sign in'}</h2><p class="intro">${t('Use a demo-only password. This account stays on this device.')}</p><form id="customerLoginForm">${registering?'<label class="field-label" for="customerName">Your name</label><input class="field" id="customerName" autocomplete="name" minlength="2" maxlength="100" required>':''}<label class="field-label" for="customerEmail">Email address</label><input class="field" id="customerEmail" type="email" autocomplete="email" placeholder="you@example.com" required><label class="field-label" for="customerPassword">Password</label><input class="field" id="customerPassword" type="password" minlength="${registering?12:1}" autocomplete="${registering?'new-password':'current-password'}" required><button class="primary-button sheet-full" type="submit">${registering?'Create account':'Sign in'}</button><p id="customerFormError" class="demo-error" role="alert" hidden></p></form><p class="preview-note">${t('Demo accounts and requests stay in this browser only.')}</p><button class="back-button" id="customerBack">Back to account options</button>`);
  $('#customerLoginForm').addEventListener('submit',async e=>{
    e.preventDefault();const button=e.currentTarget.querySelector('button[type="submit"]');button.disabled=true;
    const email=$('#customerEmail').value.trim().toLowerCase();const password=$('#customerPassword').value;const error=$('#customerFormError');
    try{
      let customer=demo.accounts.find(item=>item.email===email);
      if(registering){
        if(customer)throw Error('An account with this email already exists on this device.');
        const salt=demoId();customer={id:demoId(),email,name:$('#customerName').value.trim(),area:state.location,salt,hash:await passwordHash(password,salt)};
        demo.accounts.push(customer);
      }else if(!customer||customer.hash!==await passwordHash(password,customer.salt))throw Error('Email or password is not correct for this demo account.');
      currentEmail=email;if(!saveDemo())throw Error('Browser storage is unavailable. Try a normal browser window.');
      if(state.intent==='service'||state.intent==='problem')openRequestForm();else openCustomerRequests();
    }catch(failure){error.textContent=t(failure.message);error.hidden=false;button.disabled=false;}
  });
  $('#customerBack').addEventListener('click',openAccount);
}
function openCustomerRequests(){
  activeView='customerRequests';
  const customer=currentCustomer();
  if(!customer){show(`<h2>My service requests</h2><p class="intro">Sign in to follow your service requests and see updates from Contigoo.</p><button class="primary-button sheet-full" id="requestsSignIn">Customer sign in</button><p class="preview-note">${t('Demo accounts and requests stay in this browser only.')}</p>`);$('#requestsSignIn').addEventListener('click',()=>openCustomerAccount('login'));return;}
  const requests=demo.requests.filter(item=>item.customerId===customer.id).reverse();
  show(`<button class="back-button" id="requestsBack">${t('Account')}</button><h2>${t('My service requests')}</h2><p class="intro">${escapeHTML(customer.name)} · ${requests.length} ${t('requests')}</p><div class="admin-requests">${requests.length?requests.map(item=>`<article class="admin-request"><div><strong>${escapeHTML(item.reference)} · ${escapeHTML(t(item.serviceName||categories.find(category=>category.id===item.category)?.name||item.category))}</strong><span>${escapeHTML(item.area)}</span><small>${escapeHTML(item.description)}</small><small>${new Date(item.createdAt).toLocaleDateString(language==='ar'?'ar-EG':'en-GB')}</small></div><span class="request-state">${t(item.status)}</span><small>${t('Payment record')}: ${t(demo.transactions.filter(transaction=>transaction.requestId===item.id).at(-1)?.status||'Unrecorded')}</small></article>`).join(''):`<p class="sheet-caption">${t('No requests yet. Choose a service to begin.')}</p>`}</div><button class="primary-button sheet-full" id="newRequest">${t('New service request')}</button><p class="preview-note">${t('Demo data stays in this browser only. No real service request is sent.')}</p>`);
  $('#requestsBack').addEventListener('click',openAccount);$('#newRequest').addEventListener('click',()=>{state.intent='account';openRequestForm();});
}
function openCustomerProfile(){
  activeView='customerProfile';const customer=currentCustomer();if(!customer)return openAccount();
  show(`<button class="back-button" id="profileBack">${t('Account')}</button><h2>${t('Edit profile')}</h2><form id="profileForm"><label class="field-label" for="profileName">${t('Your name')}</label><input class="field" id="profileName" minlength="2" maxlength="100" required value="${escapeHTML(customer.name)}"><label class="field-label" for="profileArea">${t('City or neighbourhood')}</label><input class="field" id="profileArea" maxlength="100" value="${escapeHTML(customer.area||'')}"><button class="primary-button sheet-full">${t('Save changes')}</button></form>`);
  $('#profileBack').addEventListener('click',openAccount);$('#profileForm').addEventListener('submit',event=>{event.preventDefault();customer.name=$('#profileName').value.trim();customer.area=$('#profileArea').value.trim();state.location=customer.area;$('#locationLabel').textContent=state.location||t('Choose your area');saveDemo();openAccount();toast('Profile saved.');});
}
function openRequestForm(){
  activeView='requestForm';const customer=currentCustomer();if(!customer)return openAccount();
  const chosen=state.selectedCategory?.id||'';
  show(`<button class="back-button" id="requestBack">${t('Account')}</button><h2>${t('New service request')}</h2><p class="intro">${t('Choose a category and describe the problem.')}</p><form id="demoRequestForm"><label class="field-label" for="demoCategory">${t('Service catalogue')}</label><select class="field" id="demoCategory" required><option value="">${t('Choose a service')}</option>${categories.map(category=>`<option value="${category.id}" ${category.id===chosen?'selected':''} ${demoService(category.id).active?'':'disabled'}>${t(category.name)}${demoService(category.id).active?'':` — ${t('Paused')}`}</option>`).join('')}</select><label class="field-label" for="demoService">${t('Specific service')}</label><select class="field" id="demoService" required></select><label class="field-label" for="demoArea">${t('City or neighbourhood')}</label><input class="field" id="demoArea" minlength="2" maxlength="100" required value="${escapeHTML(state.location||customer.area||'')}"><label class="field-label" for="demoDescription">${t('Describe the problem')}</label><textarea class="field" id="demoDescription" minlength="8" maxlength="2000" required>${escapeHTML(state.problem)}</textarea><button class="primary-button sheet-full">${t('Save demo request')}</button></form><p class="preview-note">${t('Demo data stays in this browser only. No real service request is sent.')}</p>`);
  const populateServices=()=>{const category=categories.find(item=>item.id===$('#demoCategory').value);$('#demoService').innerHTML=`<option value="">${t('Select a service in this category')}</option>${category?category.items.map((item,index)=>`<option value="${index}">${t(item)}</option>`).join(''):''}`;$('#demoService').value=category?.id===chosen?state.selectedServiceIndex:'';};
  populateServices();
  $('#demoCategory').addEventListener('change',()=>{state.selectedServiceIndex='';populateServices();});
  $('#demoService').addEventListener('change',()=>{state.selectedServiceIndex=$('#demoService').value;});
  $('#requestBack').addEventListener('click',openAccount);$('#demoRequestForm').addEventListener('submit',event=>{event.preventDefault();const category=categories.find(item=>item.id===$('#demoCategory').value);const serviceIndex=Number($('#demoService').value);if(!category||!demoService(category.id).active||!Number.isInteger(serviceIndex)||!category.items[serviceIndex])return toast('This service is paused in the demo.');const item={id:demoId(),reference:demoReference(),customerId:customer.id,category:category.id,serviceName:category.items[serviceIndex],area:$('#demoArea').value.trim(),description:$('#demoDescription').value.trim(),status:'New',createdAt:new Date().toISOString()};demo.requests.push(item);state.intent='account';state.problem='';state.selectedCategory=null;state.selectedServiceIndex='';state.location=item.area;saveDemo();$('#locationLabel').textContent=item.area;openCustomerRequests();toast('Demo request saved.');});
}
function openAdminSignIn(){
  activeView='adminSignIn';
  show(`<button class="back-button" id="adminBack">Back to account options</button><span class="admin-mark">${icon('shield')}</span><h2>Business admin sign in</h2><p class="intro">Private workspace for the one Contigoo business. Manage services, clients, service requests and transaction records.</p><form id="adminLoginForm"><label class="field-label" for="adminUsername">Username</label><input class="field" id="adminUsername" autocomplete="username" placeholder="${t('contigoo')}"><label class="field-label" for="adminPassword">Password</label><input class="field" id="adminPassword" type="password" autocomplete="current-password" placeholder="${t('admin')}"><button class="primary-button sheet-full" type="submit">${t('Open demo admin')}</button></form><p class="preview-note">${t('Demo admin access does not check or store credentials. Use the protected web app for real authentication.')}</p>`);
  $('#adminBack').addEventListener('click',openAccount);
  $('#adminLoginForm').addEventListener('submit',e=>{e.preventDefault();$('#adminPassword').value='';openAdminDashboard('overview');});
}
function openAdminDashboard(section='overview'){
  activeView='adminPanel';
  adminSection=section;
  const sections=['overview','requests','services','clients','transactions'];
  const labels={overview:'Overview',requests:'Requests',services:'Services',clients:'Clients',transactions:'Transactions'};
  let content='';
  if(section==='overview')content=`<div class="admin-stats"><article><strong>${demo.requests.filter(item=>!['Complete','Cancelled'].includes(item.status)).length}</strong><span>${t('Active requests')}</span></article><article><strong>${categories.filter(item=>demoService(item.id).active).length}</strong><span>${t('Available services')}</span></article><article><strong>${demo.accounts.length}</strong><span>${t('Registered clients')}</span></article></div><h3>${t('Recent service requests')}</h3>${adminRequestRows()}`;
  if(section==='requests')content=`<h3>${t('Service requests')}</h3>${adminRequestRows()}`;
  if(section==='services')content=`<h3>${t('Service catalogue')}</h3><p class="sheet-caption">${t('Changes here affect requests in this browser demo only.')}</p><div class="admin-list">${categories.map(category=>`<article class="demo-service-row"><span>${t(category.name)}</span><div><button type="button" class="status-pill" data-service-toggle="${category.id}" data-status="${demoService(category.id).active?'available':'paused'}">${t(demoService(category.id).active?'Available':'Paused')}</button><label>${t('Demo price')} (${t('EGP')})<input type="number" min="0.01" step="0.01" max="10000000" data-service-price="${category.id}" value="${escapeHTML(demoService(category.id).price||'')}" placeholder="${t('Quote only')}"></label></div></article>`).join('')}</div>`;
  if(section==='clients')content=`<h3>${t('Clients')}</h3><div class="admin-list">${demo.accounts.length?demo.accounts.map(customer=>`<article><span><strong>${escapeHTML(customer.name)}</strong><small>${escapeHTML(customer.email)} · ${escapeHTML(customer.area||'')}</small></span><div><small>${demo.requests.filter(item=>item.customerId===customer.id).length} ${t('requests')}</small><button type="button" class="client-edit-button" data-client-edit="${customer.id}">${t('Edit client')}</button></div></article>`).join(''):`<p class="sheet-caption">${t('No demo clients yet.')}</p>`}</div>${editingClientId?(()=>{const customer=demo.accounts.find(item=>item.id===editingClientId);return customer?`<form id="clientEditForm" class="demo-admin-form"><h3>${t('Edit client')}: ${escapeHTML(customer.email)}</h3><label>${t('Your name')}<input id="clientEditName" minlength="2" maxlength="100" value="${escapeHTML(customer.name)}" required></label><label>${t('City or neighbourhood')}<input id="clientEditArea" maxlength="100" value="${escapeHTML(customer.area||'')}"></label><button class="primary-button sheet-full">${t('Save changes')}</button></form>`:'';})():''}`;
  if(section==='transactions')content=`<h3>${t('Service transactions')}</h3><p class="sheet-caption">${t('Manual records only. No payment is processed.')}</p><div class="admin-list">${demo.transactions.length?demo.transactions.slice().reverse().map(item=>{const request=demo.requests.find(row=>row.id===item.requestId);return `<article><span>${escapeHTML(request?.reference||'')} · ${escapeHTML(item.amount)} EGP<small>${escapeHTML(item.note||'')}</small></span><label class="demo-status-label">${t('Payment record')}<select data-transaction-status="${item.id}">${['Recorded','Settled','Void'].map(status=>`<option value="${status}" ${item.status===status?'selected':''}>${t(status)}</option>`).join('')}</select></label></article>`;}).join(''):`<p class="sheet-caption">${t('No transactions yet.')}</p>`}</div><form id="demoTransactionForm" class="demo-admin-form"><label>${t('Service request')}<select id="transactionRequest" required><option value="">${t('Choose a request')}</option>${demo.requests.filter(item=>item.status!=='Cancelled').map(item=>`<option value="${item.id}">${escapeHTML(item.reference)}</option>`).join('')}</select></label><label>${t('Amount (EGP)')}<input id="transactionAmount" type="number" min="0.01" max="10000000" step="0.01" required></label><label>${t('Payment record')}<select id="transactionStatus"><option value="Recorded">${t('Recorded')}</option><option value="Settled">${t('Settled')}</option><option value="Void">${t('Void')}</option></select></label><label>${t('Note')}<input id="transactionNote" maxlength="200"></label><button class="primary-button sheet-full">${t('Record transaction')}</button></form>`;
  show(`<button class="back-button" id="adminExit">Back to admin sign in</button><div class="admin-heading"><span class="admin-mark">${icon('shield')}</span><div><h2>Contigoo admin</h2><p>One business · customer services</p></div></div><p class="preview-note">${t('Interactive demo data is stored in this browser only. This is not protected admin access.')}</p><nav class="admin-tabs" aria-label="Admin sections">${sections.map(id=>`<button type="button" data-admin-section="${id}" aria-current="${section===id?'page':'false'}">${t(labels[id])}</button>`).join('')}</nav><div class="admin-content">${content}</div>`);
  $('#adminExit').addEventListener('click',openAdminSignIn);
  sheet.querySelectorAll('[data-admin-section]').forEach(button=>button.addEventListener('click',()=>openAdminDashboard(button.dataset.adminSection)));
  sheet.querySelectorAll('[data-service-toggle]').forEach(button=>button.addEventListener('click',()=>{const service=demo.services[button.dataset.serviceToggle]||{active:true,price:''};service.active=!service.active;demo.services[button.dataset.serviceToggle]=service;saveDemo();openAdminDashboard('services');}));
  sheet.querySelectorAll('[data-service-price]').forEach(input=>input.addEventListener('change',()=>{if(input.value&&!input.validity.valid){input.setCustomValidity(t('Enter a valid demo price or leave it blank for a quote.'));input.reportValidity();return;}const service=demo.services[input.dataset.servicePrice]||{active:true,price:''};service.price=input.value;demo.services[input.dataset.servicePrice]=service;saveDemo();toast('Demo price saved.');}));
  sheet.querySelectorAll('[data-client-edit]').forEach(button=>button.addEventListener('click',()=>{editingClientId=button.dataset.clientEdit;openAdminDashboard('clients');$('#clientEditName')?.focus();}));
  $('#clientEditForm')?.addEventListener('submit',event=>{event.preventDefault();const customer=demo.accounts.find(item=>item.id===editingClientId);if(!customer)return;customer.name=$('#clientEditName').value.trim();customer.area=$('#clientEditArea').value.trim();if(currentEmail===customer.email){state.location=customer.area;$('#locationLabel').textContent=state.location||t('Choose your area');}saveDemo();editingClientId='';openAdminDashboard('clients');toast('Client details saved.');});
  sheet.querySelectorAll('[data-request-status]').forEach(input=>input.addEventListener('change',()=>{const request=demo.requests.find(item=>item.id===input.dataset.requestStatus);if(request){request.status=input.value;saveDemo();openAdminDashboard(section);}}));
  sheet.querySelectorAll('[data-transaction-status]').forEach(input=>input.addEventListener('change',()=>{const transaction=demo.transactions.find(item=>item.id===input.dataset.transactionStatus);if(transaction){transaction.status=input.value;saveDemo();toast('Transaction status updated.');}}));
  $('#demoTransactionForm')?.addEventListener('submit',event=>{event.preventDefault();demo.transactions.push({id:demoId(),requestId:$('#transactionRequest').value,amount:$('#transactionAmount').value,status:$('#transactionStatus').value,note:$('#transactionNote').value.trim(),createdAt:new Date().toISOString()});saveDemo();openAdminDashboard('transactions');toast('Transaction recorded in demo.');});
}
function adminRequestRows(){
  return `<div class="admin-requests">${demo.requests.length?demo.requests.slice().reverse().map(item=>{const customer=demo.accounts.find(account=>account.id===item.customerId);return `<article class="admin-request"><div><strong>${escapeHTML(item.reference)}</strong><span>${escapeHTML(t(item.serviceName||categories.find(category=>category.id===item.category)?.name||item.category))} · ${escapeHTML(customer?.name||'')}</span><small>${escapeHTML(item.area)} · ${escapeHTML(item.description)}</small></div><label class="demo-status-label">${t('Status')}<select data-request-status="${item.id}">${['New','Scheduled','In progress','Complete','Cancelled'].map(status=>`<option value="${status}" ${item.status===status?'selected':''}>${t(status)}</option>`).join('')}</select></label></article>`;}).join(''):`<p class="sheet-caption">${t('No demo requests yet.')}</p>`}</div>`;
}
function goServices(){
  if(guideStep==='findService'){startGuide('search');return;}
  document.getElementById('services').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  $('#serviceSearch').focus({preventScroll:true});
}
const visitGuide = $('#visitGuide');
const guideTip = $('#guideTip');
const guideTipText = $('#guideTipText');
const guideKey = 'contigoo.interactiveGuideSeen';
const guideSteps = {
  findService: {target:'#findHelp', message:'Tap Find a service to see the kinds of help available for your home.'},
  search: {target:'#serviceSearch', anchor:'.search-wrap', message:'Search for what needs fixing, or choose a service below.'},
};
let guideStep;
let guideTarget;
function clearGuideTarget(){
  guideTarget?.classList.remove('guided-control');
  guideTarget?.removeAttribute('aria-describedby');
  guideTarget=undefined;
  guideTip.hidden=true;
}
function updateGuideTip(){
  if(guideStep)guideTipText.textContent=t(guideSteps[guideStep].message);
}
function pointToGuideControl(focus=false){
  clearGuideTarget();
  const {target,anchor}=guideSteps[guideStep];
  guideTarget=$(target);
  if(!guideTarget)return;
  const host=anchor?$(anchor):guideTarget;
  host.after(guideTip);
  updateGuideTip();
  guideTip.hidden=false;
  guideTarget.classList.add('guided-control');
  guideTarget.setAttribute('aria-describedby','guideTipText');
  if(focus){
    guideTarget.scrollIntoView({block:'center',behavior:'instant'});
    guideTarget.focus({preventScroll:true});
  }
}
function startGuide(step){
  visitGuide.hidden=true;
  guideStep=step;
  pointToGuideControl(true);
}
function dismissGuide(){
  visitGuide.hidden=true;
  clearGuideTarget();
  guideStep=undefined;
}
function closeGuide(){
  const target=guideTarget||$('#findHelp');
  dismissGuide();
  target.focus({preventScroll:true});
}
$('#dismissGuide').addEventListener('click',closeGuide);
$('#dismissTip').addEventListener('click',closeGuide);
$('#guideServices').addEventListener('click',()=>startGuide('findService'));
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&(event.target===guideTarget||guideTip.contains(event.target)||visitGuide.contains(event.target))){
    event.preventDefault();closeGuide();
  }
});
$('#locationButton').addEventListener('click',openLocation);
$('#findHelp').addEventListener('click',goServices);
$('#browseServices').addEventListener('click',goServices);
$('#everydayGrid').addEventListener('click',event=>{
  const shortcut=event.target.closest('[data-issue]');
  if(shortcut)openCategory(shortcut.dataset.issue);
});
$('#navServices').addEventListener('click',goServices);
$('#navHome').addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
$('#navAccount').addEventListener('click',()=>{state.intent='account';state.selectedCategory=null;openAccount();});
$('#navRequests').addEventListener('click',openCustomerRequests);
$('#describeProblem').addEventListener('click',openProblem);
$('#serviceSearch').addEventListener('input',e=>{if(guideStep==='search')dismissGuide();state.query=e.target.value;renderCategories();});
$('#categoryGrid').addEventListener('click',e=>{const button=e.target.closest('[data-category]');if(button){if(guideStep==='search')dismissGuide();openCategory(button.dataset.category);}});
$('#allCategories').addEventListener('click',()=>{state.expanded=!state.expanded;renderCategories();});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{state.filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});renderCategories();}));
$('#clearSearch').addEventListener('click',()=>{state.query='';state.filter='all';$('#serviceSearch').value='';document.querySelector('[data-filter="all"]').click();$('#serviceSearch').focus();});
$('#languageMode').addEventListener('click',event=>{
  const button=event.target.closest('[data-language]');
  if(!button)return;
  languageMode=button.dataset.language;
  try{localStorage.setItem(languageStorageKey,languageMode);}catch{/* Keep switching usable when storage is blocked. */}
  applyLanguage();
});
$('#sheetLanguage').addEventListener('click',event=>{
  const button=event.target.closest('[data-sheet-language]');if(!button)return;
  languageMode=button.dataset.sheetLanguage;
  try{localStorage.setItem(languageStorageKey,languageMode);}catch{}
  applyLanguage();
});
window.addEventListener('languagechange',()=>{if(languageMode==='auto')applyLanguage();});

// Three quick taps from the published preview open the real, protected admin app.
const homeLogo=document.querySelector('.app-header .brand');
if(homeLogo){
  let logoActivations=0;
  let logoActivationTimer;
  homeLogo.addEventListener('click',event=>{
    event.preventDefault();
    logoActivations+=1;
    window.clearTimeout(logoActivationTimer);
    if(logoActivations===3){
      logoActivations=0;
      window.location.assign(new URL('admin/',window.location.href));
      return;
    }
    logoActivationTimer=window.setTimeout(()=>{logoActivations=0;},2000);
  });
}

paintIcons();applyLanguage();
function showGuideOnFirstVisit(){
  for(const name of ['localStorage','sessionStorage']){
    try{
      const storage=window[name];
      if(storage.getItem(guideKey)==='1')return;
      storage.setItem(guideKey,'1');
      visitGuide.hidden=false;
      return;
    }catch{}
  }
}
showGuideOnFirstVisit();
