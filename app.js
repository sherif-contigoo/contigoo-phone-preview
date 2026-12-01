'use strict';

// Local design preview. No API calls, account creation, or booking submission.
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
  'What brings you here?':'إيه اللي جابك هنا؟',
  'I need a service':'محتاج خدمة',
  'I’m a business owner':'أنا صاحب نشاط تجاري',
  'Skip guide':'تخطّي الجولة',
  'Getting started':'ابدأ مع كونتيجو',
  'Tap Find a service to see the kinds of help available for your home.':'اضغط على «ابحث عن خدمة» وشوف أنواع المساعدة المتاحة لبيتك.',
  'Search for what needs fixing, or choose a service below.':'ابحث عن اللي محتاج يتصلّح، أو اختار خدمة من اللي تحت.',
  'Tap Grow your business to see how to offer services, sell products, or do both.':'اضغط على «نمّي شغلك» علشان تعرف إزاي تقدّم خدمات أو تبيع منتجات أو تعمل الاتنين.',
  'Choose what you offer, then create your business account. Already have one? Select Sign in.':'اختار بتقدّم إيه، وبعدها اضغط «إنشاء حساب». عندك حساب بالفعل؟ اختار «تسجيل الدخول».',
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
  'Describe the problem':'اوصف المشكلة', 'YOUR SKILLS. YOUR SHOP. YOUR OPPORTUNITY.':'مهاراتك. متجرك. فرصتك.',
  'Make yourself':'خلّي شغلك', 'at home on Contigoo.':'يكبر مع كونتيجو.',
  'Offer services, sell products, or do both.':'قدّم خدمات، بيع منتجات، أو الاتنين مع بعض.',
  'One business account. Your next chapter.':'حساب أعمال واحد. وخطوة جديدة لشغلك.',
  'Grow your business':'نمّي شغلك',
  'Interactive design preview · No bookings or accounts are created.':'معاينة تفاعلية للتصميم · لا يتم إنشاء حجوزات أو حسابات.',
  'Main navigation':'التنقل الرئيسي', 'Home':'الرئيسية', 'Services':'الخدمات',
  'For business':'للأعمال', 'Account':'الحساب', 'Close dialog':'أغلق النافذة',
  'Help, closer to home.':'المساعدة أقرب لبيتك.',
  'Choose the neighbourhood you’re browsing for. You can change it whenever you need.':'اختر المنطقة اللي بتدور فيها على خدمة. تقدر تغيّرها في أي وقت.',
  'City or neighbourhood':'المدينة أو المنطقة', 'e.g. Maadi, Cairo':'مثال: المعادي، القاهرة',
  'An area is enough for now. No full address needed.':'اسم المنطقة كفاية دلوقتي، مش محتاجين عنوانك بالتفصيل.',
  'Use this area':'اختَر المنطقة دي',
  'This preview remembers your area only while this page is open. Provider coverage hasn’t been connected yet.':'المعاينة بتحتفظ بمنطقتك طول ما الصفحة مفتوحة بس. مناطق تغطية مقدمي الخدمات لسه مش متصلة.',
  'Please enter a city or neighbourhood.':'اكتب اسم المدينة أو المنطقة.',
  'A little attention makes a big difference. Explore help with:':'اهتمام بسيط يفرق كتير. اكتشف المساعدة في:',
  'Request help':'اطلب مساعدة', 'Suggested category for review.':'قسم مقترح للمراجعة.',
  'Preview only. Services, provider coverage and prices are not live.':'دي معاينة بس. الخدمات وتغطية مقدمي الخدمة والأسعار لسه مش متاحة فعليًا.',
  'What’s happening at home?':'إيه المشكلة في البيت؟',
  'Tell us what needs attention. A short description is a great place to start.':'قول لنا إيه اللي محتاج اهتمام. وصف بسيط بداية كويسة.',
  'For example: the kitchen tap keeps dripping, even when it’s closed.':'مثال: حنفية المطبخ بتسرّب حتى وهي مقفولة.',
  'Continue':'متابعة', 'Use an example for this preview. No request will be sent.':'استخدم مثال في المعاينة. مش هيتبعت أي طلب.',
  'Please add a little more detail (at least 8 characters).':'اكتب تفاصيل أكتر شوية (٨ أحرف على الأقل).',
  'Your problem description is kept while you continue.':'وصف المشكلة محفوظ وإنت بتكمّل الخطوات.',
  'Your services and your products, together in one place.':'خدماتك ومنتجاتك، مع بعض في مكان واحد.',
  'Choose how you’d like to use Contigoo.':'اختَر إزاي تحب تستخدم كونتيجو.',
  'Back to your request':'ارجع لطلبك', 'Welcome back.':'أهلًا برجوعك.',
  'Make yourself at home.':'أهلًا بيك في كونتيجو.', 'Account access':'الدخول للحساب',
  'Create account':'إنشاء حساب', 'Sign in':'تسجيل الدخول',
  'Preview your workspace':'عاين مساحة عملك', 'How will you use Contigoo?':'هتستخدم كونتيجو إزاي؟',
  'Customer':'عميل', 'Get help at home and shop for products.':'اطلب مساعدة لبيتك وتسوق المنتجات.',
  'Business / provider':'نشاط تجاري / مقدم خدمة', 'What do you offer?':'بتقدّم إيه؟',
  'Business offerings':'عروض النشاط التجاري', 'Products':'منتجات', 'Both':'الاتنين',
  'Services and products share one business account.':'الخدمات والمنتجات في حساب أعمال واحد.',
  'Preview this journey':'عاين الخطوات',
  'Account-flow preview only. Sign-in and registration are not connected. No personal information is collected or account created.':'دي معاينة لخطوات الحساب بس. التسجيل والدخول مش متصلين. لا يتم جمع بيانات شخصية أو إنشاء حساب.',
  'Your business profile, services and product catalogue will share one workspace.':'ملف نشاطك وخدماتك وكتالوج منتجاتك هيكونوا في مساحة عمل واحدة.',
  'Your business profile and service listings will live in one workspace.':'ملف نشاطك وقائمة خدماتك هيكونوا في مساحة عمل واحدة.',
  'Your business profile and product catalogue will live in one workspace.':'ملف نشاطك وكتالوج منتجاتك هيكونوا في مساحة عمل واحدة.',
  'After signing in, you would continue with the problem you described.':'بعد تسجيل الدخول، هتكمّل طلب المساعدة للمشكلة اللي وصفتها.',
  'After signing in, you would be able to manage service requests and product orders.':'بعد تسجيل الدخول، هتقدر تدير طلبات الخدمات والمنتجات.',
  'One business. More possibilities.':'نشاط واحد. وفرص أكتر.', 'Your home, in good hands.':'بيتك في أيد أمينة.',
  'This is the end of this design-preview journey. No account, booking, product listing or order has been created.':'دي نهاية خطوات معاينة التصميم. لم يتم إنشاء أي حساب أو حجز أو منتج أو طلب.',
  'Back to exploring':'ارجع للاستكشاف',
  'Registration preview':'معاينة إنشاء حساب', 'Sign-in preview':'معاينة تسجيل الدخول',
  'Back to account options':'ارجع لخيارات الحساب',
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
function applyLanguage(){
  language=languageMode==='auto'?detectedLanguage():languageMode;
  document.documentElement.lang=language;
  document.documentElement.dir=language==='ar'?'rtl':'ltr';
  document.title=language==='ar'?'كونتيجو · بيتك في أيد أمينة':'Contigoo · Feel at home';
  document.querySelector('meta[name="description"]').content=language==='ar'?'كونتيجو — مساعدة لكل احتياجات بيتك.':'Contigoo — a little help for everything at home.';
  localize();
  updateGuideTip();
  document.querySelectorAll('[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===languageMode)));
  $('#languageStatus').textContent=t(languageMode==='auto'?'Following your device language: {language}.':'Selected language: {language}.',{language:language==='ar'?'العربية':'English'});
  $('#locationLabel').textContent=state.location||t('Choose your area');
  if(toastContent&&!$('#toast').hidden)$('#toast').textContent=t(toastContent.message,toastContent.values);
  renderCategories();
  if(sheet.open){
    const draftArea=$('#area')?.value;
    const draftProblem=$('#problem')?.value;
    if(activeView==='location')openLocation();
    else if(activeView==='category')openCategory(state.selectedCategory.id);
    else if(activeView==='problem')openProblem();
    else if(activeView==='account')openAccount();
    else if(activeView==='journey')openJourneyPreview();
    if(draftArea!==undefined&&$('#area'))$('#area').value=draftArea;
    if(draftProblem!==undefined&&$('#problem'))$('#problem').value=draftProblem;
  }
}

const state={filter:'all',query:'',expanded:false,location:'',intent:'account',selectedCategory:null,role:'customer',offering:'both',authMode:'register',problem:''};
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
  $('#sheetContent').innerHTML=content;
  localize(sheet);
  paintIcons(sheet);
  sheet.querySelectorAll('input,textarea').forEach(field=>field.addEventListener('invalid',()=>field.setCustomValidity(t(field.id==='area'?'Please enter a city or neighbourhood.':'Please add a little more detail (at least 8 characters).'))));
  if(!sheet.open)sheet.showModal();
  sheet.scrollTop=0;
  $('#closeSheet').focus();
  if(guideStep==='businessAccount'&&activeView==='account')pointToGuideControl();
}
function close(){sheet.close();}
sheet.addEventListener('close',()=>{
  if(guideStep==='businessAccount')dismissGuide();
  const target=returnFocus?.isConnected&&returnFocus!==document.body?returnFocus:$('#navServices');
  target.focus({preventScroll:true});openingControl=null;
});
sheet.addEventListener('click',e=>{if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}});
$('#closeSheet').addEventListener('click',close);
function toast(message,values={}){clearTimeout(toastTimer);toastContent={message,values};$('#toast').textContent=t(message,values);$('#toast').hidden=false;toastTimer=setTimeout(()=>{$('#toast').hidden=true;toastContent=null;},4500);}
function openLocation(){
  activeView='location';
  show(`${photo("neighbourhood","sheet-photo")}<h2>Help, closer to home.</h2><p class="intro">Choose the neighbourhood you’re browsing for. You can change it whenever you need.</p><form id="locationForm"><label class="field-label" for="area">City or neighbourhood</label><input class="field" id="area" name="area" placeholder="e.g. Maadi, Cairo" maxlength="60" value="${escapeHTML(state.location)}" autocomplete="off" required><p class="sheet-caption">An area is enough for now. No full address needed.</p><button class="primary-button sheet-full" type="submit">Use this area ${icon('check')}</button></form><p class="preview-note">This preview remembers your area only while this page is open. Provider coverage hasn’t been connected yet.</p>`);
  $('#locationForm').addEventListener('submit',e=>{e.preventDefault();const value=$('#area').value.trim();if(!value){$('#area').setCustomValidity(t('Please enter a city or neighbourhood.'));$('#area').reportValidity();return;}state.location=value;$('#locationLabel').textContent=value;close();toast('Browsing for {area}',{area:value});});
  $('#area').addEventListener('input',()=>$('#area').setCustomValidity(''));
}
function openCategory(id){
  activeView='category';
  const category=categories.find(c=>c.id===id);if(!category)return;
  state.selectedCategory=category;state.intent='service';
  show(`${photo(categoryPhoto[category.id]||category.id,"sheet-photo")}<h2>${category.name}</h2><p class="intro">A little attention makes a big difference. Explore help with:</p><ul class="service-list">${category.items.map(item=>`<li>${icon('check')}<span>${item}</span></li>`).join('')}</ul><button class="primary-button sheet-full" id="requestService">Request help ${icon('tool')}</button><p class="preview-note">${category.proposed?t('Suggested category for review.')+' ':''}${t('Preview only. Services, provider coverage and prices are not live.')}</p>`);
  $('#requestService').addEventListener('click',()=>{state.role='customer';openAccount();});
}
function openProblem(){
  activeView='problem';
  state.intent='problem';state.selectedCategory=null;
  show(`${photo("describe-repair","sheet-photo")}<h2>What’s happening at home?</h2><p class="intro">Tell us what needs attention. A short description is a great place to start.</p><form id="problemForm"><label class="field-label" for="problem">Describe the problem</label><textarea class="field" id="problem" minlength="8" maxlength="500" required placeholder="For example: the kitchen tap keeps dripping, even when it’s closed.">${escapeHTML(state.problem)}</textarea><button class="primary-button sheet-full" type="submit">Continue</button></form><p class="preview-note">Use an example for this preview. No request will be sent.</p>`);
  $('#problemForm').addEventListener('submit',e=>{e.preventDefault();const value=$('#problem').value.trim();if(value.length<8){$('#problem').setCustomValidity(t('Please add a little more detail (at least 8 characters).'));$('#problem').reportValidity();return;}state.problem=value;state.role='customer';openAccount();});
  $('#problem').addEventListener('input',()=>$('#problem').setCustomValidity(''));
}
function openBusiness(){
  if(guideStep==='joinBusiness')guideStep='businessAccount';
  state.intent='business';state.role='business';state.selectedCategory=null;openAccount();
  if(guideStep==='businessAccount')pointToGuideControl(true);
}
function openAccount(){
  activeView='account';
  const returning=state.authMode==='signin';
  const context=state.intent==='service'?t('Continue with your {category} request.',{category:language==='ar'?t(state.selectedCategory.name):state.selectedCategory.name.toLowerCase()}):state.intent==='problem'?'Your problem description is kept while you continue.':state.intent==='business'?'Your services and your products, together in one place.':'Choose how you’d like to use Contigoo.';
  show(`${state.intent==='service'||state.intent==='problem'?'<button class="back-button" id="backToIntent">Back to your request</button>':''}<h2>${returning?'Welcome back.':'Make yourself at home.'}</h2><p class="intro">${escapeHTML(context)}</p><div class="account-tabs" role="group" aria-label="Account access"><button data-mode="register">Create account</button><button data-mode="signin">Sign in</button></div><p class="field-label">${returning?'Preview your workspace':'How will you use Contigoo?'}</p><div class="sheet-options"><button class="option" data-role="customer" aria-pressed="${state.role==='customer'}">${photo("customer","option-photo")}<span><strong>Customer</strong><small>Get help at home and shop for products.</small></span></button><button class="option" data-role="business" aria-pressed="${state.role==='business'}">${photo("business","option-photo")}<span><strong>Business / provider</strong><small>Offer services, sell products, or do both.</small></span></button></div><div id="offeringFields" ${state.role==='business'?'':'hidden'}><p class="field-label">What do you offer?</p><div class="offer-options" role="group" aria-label="Business offerings">${['services','products','both'].map(v=>`<button data-offering="${v}" aria-pressed="${state.offering===v}">${v[0].toUpperCase()+v.slice(1)}</button>`).join('')}</div><p class="sheet-caption">Services and products share one business account.</p></div><button class="primary-button sheet-full" id="continueAccount">Preview this journey</button><p class="preview-note">Account-flow preview only. Sign-in and registration are not connected. No personal information is collected or account created.</p>`);
  $('#backToIntent')?.addEventListener('click',()=>state.intent==='service'?openCategory(state.selectedCategory.id):openProblem());
  sheet.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{state.authMode=b.dataset.mode;openJourneyPreview();}));
  sheet.querySelectorAll('[data-role]').forEach(b=>b.addEventListener('click',()=>{state.role=b.dataset.role;sheet.querySelectorAll('[data-role]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#offeringFields').hidden=state.role!=='business';}));
  sheet.querySelectorAll('[data-offering]').forEach(b=>b.addEventListener('click',()=>{state.offering=b.dataset.offering;sheet.querySelectorAll('[data-offering]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}));
  $('#continueAccount').addEventListener('click',openJourneyPreview);
}
function openJourneyPreview(){
  activeView='journey';
  const business=state.role==='business';
  const next=business?(state.offering==='both'?'Your business profile, services and product catalogue will share one workspace.':state.offering==='services'?'Your business profile and service listings will live in one workspace.':'Your business profile and product catalogue will live in one workspace.'):(state.intent==='service'?t(state.authMode==='signin'?'After signing in, you would continue your {category} request.':'After creating an account, you would continue your {category} request.',{category:language==='ar'?t(state.selectedCategory.name):state.selectedCategory.name.toLowerCase()}):state.intent==='problem'?(state.authMode==='signin'?'After signing in, you would continue with the problem you described.':'After creating an account, you would continue with the problem you described.'):(state.authMode==='signin'?'After signing in, you would be able to manage service requests and product orders.':'After creating an account, you would be able to manage service requests and product orders.'));
  show(`<div class="preview-complete"><button class="back-button" id="backToAccount">Back to account options</button><p class="eyebrow">${state.authMode==='signin'?'Sign-in preview':'Registration preview'}</p>${photo(business?"business":"customer","sheet-photo")}<h2>${business?'One business. More possibilities.':'Your home, in good hands.'}</h2><p class="intro">${escapeHTML(next)}</p><p class="preview-note">This is the end of this design-preview journey. No account, booking, product listing or order has been created.</p><button class="primary-button sheet-full" id="backHome">Back to exploring</button></div>`);
  $('#backToAccount').addEventListener('click',openAccount);
  $('#backHome').addEventListener('click',close);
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
  joinBusiness: {target:'#joinBusiness', message:'Tap Grow your business to see how to offer services, sell products, or do both.'},
  businessAccount: {target:'[data-mode="register"]', anchor:'.account-tabs', message:'Choose what you offer, then create your business account. Already have one? Select Sign in.'},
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
$('#guideBusiness').addEventListener('click',()=>startGuide('joinBusiness'));
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&(event.target===guideTarget||guideTip.contains(event.target)||visitGuide.contains(event.target))){
    event.preventDefault();closeGuide();
  }
});
sheet.addEventListener('click',event=>{
  if(guideStep==='businessAccount'&&event.target.closest('[data-mode],#continueAccount'))dismissGuide();
},true);
$('#locationButton').addEventListener('click',openLocation);
$('#findHelp').addEventListener('click',goServices);
$('#browseServices').addEventListener('click',goServices);
$('#everydayGrid').addEventListener('click',event=>{
  const shortcut=event.target.closest('[data-issue]');
  if(shortcut)openCategory(shortcut.dataset.issue);
});
$('#navServices').addEventListener('click',goServices);
$('#navHome').addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
$('#navBusiness').addEventListener('click',openBusiness);
$('#joinBusiness').addEventListener('click',openBusiness);
$('#navAccount').addEventListener('click',()=>{state.intent='account';state.selectedCategory=null;state.role='customer';openAccount();});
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
window.addEventListener('languagechange',()=>{if(languageMode==='auto')applyLanguage();});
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
