// 30 Soatlik Frontend Vibecoding Darslik Rejasi V3 Database
const curriculum = [
  {
    id: 1,
    moduleId: 1,
    module: "1-Modul: Kirish",
    topic: "Vibecoding nima? AI kodlash va frontend arxitekturasi",
    assignment: "AI imkoniyatlarini o'rganish va reja tuzish",
    guideline: "Ushbu darsda an'anaviy kodlash va AI bilan 'Vibecoding' (tezkor va interaktiv AI yordamida dasturlash) o'rtasidagi farqni o'rganasiz. AI vositalari arxitekturani qanday tushunishi haqida tushunchaga ega bo'lasiz.",
    defaultPrompt: "Men yangi frontend dasturchiman va 'Vibecoding' kontseptsiyasini o'rganmoqchiman. Iltimos, menga AI yordamida dastur yaratishda eng samarali ish jarayoni (workflow) va AI kodlash asboblarining arxitekturasini tushuntirib bering.",
    tools: ["ChatGPT", "Claude", "Gemini"],
    duration: "1 Soat"
  },
  {
    id: 2,
    moduleId: 1,
    module: "1-Modul: Kirish",
    topic: "Claude Code, Codex va Gemini muhitini sozlash",
    assignment: "Terminal va IDE ni AI bilan integratsiya qilish",
    guideline: "AI asboblarini terminal va IDE (VS Code, Cursor) bilan integratsiya qilish. Claude Code CLI va tegishli API kalitlarni to'g'ri o'rnatishni o'rganamiz.",
    defaultPrompt: "Mening kompyuterimda VS Code va terminal o'rnatilgan. Menga Claude Code yoki o'xshash AI terminal CLI asboblarini o'rnatish, sozlash va API kalitlarni xavfsiz integratsiya qilish bo'yicha bosqichma-bosqich qo'llanma ber.",
    tools: ["Claude Code", "VS Code", "Terminal"],
    duration: "1 Soat"
  },
  {
    id: 3,
    moduleId: 1,
    module: "1-Modul: Kirish",
    topic: "Prompt muhandisligi. UI/UX uchun to'g'ri buyruq berish",
    assignment: "Samarali va samarasiz promptlarni sinab ko'rish",
    guideline: "AI dan yuqori sifatli va xatosiz kod olish sirlari. Kontekst berish, cheklovlar qo'yish va kutilayotgan natija formatini aniq ta'riflash.",
    defaultPrompt: "Frontend UI komponentlarini yaratishda AI ga beriladigan eng samarali prompt shablonini (prompt template) ko'rsat. Yaxshi va yomon promptlar farqini misollar bilan tushuntir.",
    tools: ["Prompt Engineering", "Claude", "Gemini"],
    duration: "1 Soat"
  },
  {
    id: 4,
    moduleId: 1,
    module: "1-Modul: Kirish",
    topic: "Stitch yordamida dizayn tizimini yaratish",
    assignment: "Loyiha uchun dizayn yaratib eksport qilish",
    guideline: "Dizayn tizimlari va Stitch vositasi yordamida ranglar palitrasi, tipografiya va UI elementlarini tizimlashtirish. Dizayn assetlarini kodga tayyorlash.",
    defaultPrompt: "Stitch dizayn tizimini o'rganish uchun menga ranglar palitrasi, shriftlar o'lchami va UI komponentlari (tugmalar, inputlar) uchun standart dizayn tizimi tokenlarini JSON formatida tayyorlab ber.",
    tools: ["Stitch", "Figma", "Design Tokens"],
    duration: "1 Soat"
  },
  {
    id: 5,
    moduleId: 1,
    module: "1-Modul: Kirish",
    topic: "1-Amaliyot: Birinchi Vibe-loyiha",
    assignment: "AI bilan shaxsiy Landing Page yaratish",
    guideline: "1-modul yakunida shaxsiy portfolio yoki landing page saytini to'liq AI vositalari yordamida vibecoding qilib, minimal vaqtda noldan yig'amiz.",
    defaultPrompt: "Menga noldan chiroyli va zamonaviy shaxsiy portfolio veb-sayti (Landing Page) kerak. Uni faqat HTML5 va chiroyli dizayndagi modern Vanilla CSS bilan yozib ber. Sahifada Qorong'u rejim (dark mode), shaxsiy ma'lumotlar, loyihalar galereyasi va aloqa formasi bo'lsin.",
    tools: ["HTML5", "CSS3", "Vibecoding"],
    duration: "1 Soat"
  },
  {
    id: 6,
    moduleId: 2,
    module: "2-Modul: UI Komponentlari",
    topic: "Stitch va Claude Code integratsiyasi",
    assignment: "Stitch dizaynini Claude orqali kodga o'tkazish",
    guideline: "Stitch vositasida yaratilgan dizayn spetsifikatsiyalari va uning parametrlarini Claude orqali tezkor ravishda toza HTML/CSS kodga o'tkazish metodikasi.",
    defaultPrompt: "Menda Stitch orqali olingan quyidagi dizayn parametrlari bor (Rang: #1E293B, Border-radius: 12px, Shadow: glass-like). Claude, iltimos, ushbu parametrlarga mos keluvchi premium shisha effektli (glassmorphic) kard (card) komponenti kodini CSS va HTML da taqdim et.",
    tools: ["Stitch", "Claude Code", "Vanilla CSS"],
    duration: "1 Soat"
  },
  {
    id: 7,
    moduleId: 2,
    module: "2-Modul: UI Komponentlari",
    topic: "Codex va Gemini yordamida UI komponentlarini yaratish",
    assignment: "Qayta ishlatiluvchi UI qismlarini generatsiya qilish",
    guideline: "Qayta ishlatiluvchi (reusable) komponentlar yaratish qoidalari. Gemini va Codex bilan ishlashda modullilikni ta'minlash.",
    defaultPrompt: "Menga React yoki oddiy Web Components uchun qayta ishlatilishi mumkin bo'lgan, dinamik 'Badge' (nishon) va 'Button' (tugma) komponentlarini yaratib ber. Ular turli holatlar (success, danger, warning, primary) va o'lchamlarni qo'llab-quvvatlasin.",
    tools: ["Gemini", "Codex", "Web Components"],
    duration: "1 Soat"
  },
  {
    id: 8,
    moduleId: 2,
    module: "2-Modul: UI Komponentlari",
    topic: "Tailwind CSS bilan tezkor dizayn (Responsive)",
    assignment: "Mobil va Web uchun moslashuvchan maket yaratish",
    guideline: "Responsive dizayn asosi: Mobile-First yondashuvi. Tailwind klasslari yoki modern CSS Grid/Flexbox yordamida har xil ekranlarga moslashish sirlari.",
    defaultPrompt: "Menga mobil qurilmalardan tortib katta monitorlargacha moslashuvchan (fully responsive) bo'lgan 3 ta ustunli 'Xizmatlarimiz' (Services) bo'limi maketini responsive CSS Grid va chiroyli hover effektlari bilan yozib ber.",
    tools: ["Tailwind CSS", "Responsive Design", "CSS Grid"],
    duration: "1 Soat"
  },
  {
    id: 9,
    moduleId: 2,
    module: "2-Modul: UI Komponentlari",
    topic: "Animatsiyalar va UX: Framer Motion va AI",
    assignment: "Sahifa o'tishlari va animatsiyalarni yozdirish",
    guideline: "Foydalanuvchi tajribasini (UX) yaxshilash uchun animatsiyalar yaratish. Framer Motion, CSS Keyframes yoki oddiy Transition yordamida o'tishlar yozish.",
    defaultPrompt: "Saytga kirganda elementlarning silliq va chiroyli chiqib kelishi (fade-in, slide-up, hover zoom) uchun CSS keyframe animatsiyalari to'plamini yarating. Har bir effekt uchun alohida klasslar bo'lsin.",
    tools: ["Framer Motion", "CSS Animations", "UX Design"],
    duration: "1 Soat"
  },
  {
    id: 10,
    moduleId: 2,
    module: "2-Modul: UI Komponentlari",
    topic: "Dizayn tizimini kengaytirish",
    assignment: "O'z UI kutubxonangizni yaratish",
    guideline: "Shaxsiy tugmalar, alertlar, tablar, modal oynalar va dropdownlarni bitta komponentlar tizimiga (UI Kit) jamlash.",
    defaultPrompt: "Kichik loyihalar uchun mos bo'lgan, bir-biriga mos dizayndagi modern UI Kit yarating. Ichida Accordion, Alert, Modal va Dropdown komponentlari bo'lsin. Har biri uchun silliq ochilib-yopilish effektlarini qo'shing.",
    tools: ["UI Kit", "Design Systems", "Component Library"],
    duration: "1 Soat"
  },
  {
    id: 11,
    moduleId: 2,
    module: "2-Modul: UI Komponentlari",
    topic: "AI yordamida xatolarni topish (Debugging)",
    assignment: "Vizual xatolarni AI orqali to'g'rilash",
    guideline: "CSS xatolari (overflow, noto'g'ri joylashuv, z-index muammolari) va JS konsol xatolarini skrinshot yoki kodni AI ga berish orqali tezkor tuzatish usullari.",
    defaultPrompt: "Menda CSS-da flexbox elementlarim ekranga sig'may pastga tushib ketyapti va o'ng tomonga qarab chiqib ketish (horizontal overflow) yuzaga kelyapti. Buni tuzatish uchun nimalarga e'tibor berishim kerak? Muammoni bartaraf etuvchi CSS kodini yozib ber.",
    tools: ["Debugging", "Chrome DevTools", "CSS Fixes"],
    duration: "1 Soat"
  },
  {
    id: 12,
    moduleId: 2,
    module: "2-Modul: UI Komponentlari",
    topic: "2-Amaliyot: Murakkab UI Layout yig'ish",
    assignment: "Dashboard dizaynini to'liq kodga o'tkazish",
    guideline: "Modul yakuniy loyihasi. Chap tomonda sidebar, yuqorida header, markazda ma'lumotlar kartalari va jadvallardan iborat murakkab boshqaruv paneli (Dashboard layout) yaratish.",
    defaultPrompt: "Menga zamonaviy va chiroyli 'SaaS Admin Dashboard' andozasi kerak. U to'liq responsive, qorong'u rejimga ega, chap panelida navigatsiya (Sidebar), yuqorida qidiruv paneli va profil (Header), o'rtada esa asosiy statistika kartalari (karta shaklida grafiklar o'rni bilan) va so'nggi foydalanuvchilar jadvalidan iborat bo'lsin.",
    tools: ["Dashboard UI", "Grid Layout", "Interactive UI"],
    duration: "1 Soat"
  },
  {
    id: 13,
    moduleId: 3,
    module: "3-Modul: Holat va Mantiq",
    topic: "React-da holatni boshqarish asoslari",
    assignment: "Oddiy hisoblagich yoki to-do mantiqini qo'shish",
    guideline: "Ilovalarda dinamik ma'lumotlar bilan ishlash. React-dagi `useState` yoki Vanilla JS-da holatni boshqarish (State) asoslari.",
    defaultPrompt: "Oddiy JavaScript (yoki React) yordamida holatni (state) boshqarish qanday amalga oshiriladi? Iltimos, menga xaridlar ro'yxatini (To-Do) qo'shadigan, o'chiradigan va bajarilgan deb belgilaydigan sodda, ammo chiroyli interfeysli kodni yozib ber.",
    tools: ["React State", "Vanilla State", "JavaScript"],
    duration: "1 Soat"
  },
  {
    id: 14,
    moduleId: 3,
    module: "3-Modul: Holat va Mantiq",
    topic: "Murakkab holat boshqaruvi (Zustand yoki Redux)",
    assignment: "Global holatni boshqarish tizimini o'rnatish",
    guideline: "Katta ilovalarda komponentlar o'rtasida ma'lumot uzatish (prop drilling) muammosi va uni eng yengil kutubxona bo'lgan Zustand orqali hal etish.",
    defaultPrompt: "Zustand kutubxonasidan foydalanib, global holatni (global state) qanday sozlash mumkin? Foydalanuvchi tizimga kirganligi (auth state) va savatchadagi mahsulotlar sonini boshqaradigan sodda Zustand store namunasini yaratib ber.",
    tools: ["Zustand", "Global State", "React"],
    duration: "1 Soat"
  },
  {
    id: 15,
    moduleId: 3,
    module: "3-Modul: Holat va Mantiq",
    topic: "AI bilan formalarni boshqarish va validatsiya",
    assignment: "Murakkab ro'yxatdan o'tish formasini yaratish",
    guideline: "Formalardagi ma'lumotlarni yig'ish, kiritilgan qiymatlarni (email, parol) tekshirish (validation) va xatolarni foydalanuvchiga chiroyli tarzda ko'rsatish.",
    defaultPrompt: "Ro'yxatdan o'tish formasini yaratish kerak. Unda Email (to'g'ri format), Parol (kamida 8 ta belgi va son qatnashgan bo'lishi kerak) va Parolni tasdiqlash maydonlari bo'lsin. Ma'lumotlar noto'g'ri yozilsa, real vaqtda chiroyli qizil ogohlantirishlar chiqsin. JavaScript validatsiya mantiqini yozib ber.",
    tools: ["Form Validation", "Formik / React Hook Form", "RegEx"],
    duration: "1 Soat"
  },
  {
    id: 16,
    moduleId: 3,
    module: "3-Modul: Holat va Mantiq",
    topic: "Ma'lumotlarni filtrlash va qidirish mantiqi",
    assignment: "Mahsulotlar uchun qidiruv tizimini yozdirish",
    guideline: "Katta hajmdagi ma'lumotlar ichidan qidiruv so'zi bo'yicha filtrlash, toifalar (category) bo'yicha saralash va narxiga ko'ra tartiblash mantiqini yozish.",
    defaultPrompt: "Menda mahsulotlar ro'yxati bor (nomi, narxi, toifasi, reytingi). Foydalanuvchi matn yozganda real vaqtda qidiradigan, dropdown orqali toifaga qarab ajratadigan va narxi bo'yicha o'sish/kamayish tartibida saralaydigan JavaScript funksiyasini yozib ber.",
    tools: ["Search Logic", "Array Filtering", "UI Search Bar"],
    duration: "1 Soat"
  },
  {
    id: 17,
    moduleId: 3,
    module: "3-Modul: Holat va Mantiq",
    topic: "Lokal saqlash: LocalStorage va Cookies",
    assignment: "Foydalanuvchi sozlamalarini brauzerda saqlash",
    guideline: "Sayt yopilib qayta ochilganda ham foydalanuvchi ma'lumotlari (masalan, qorong'u rejim sozlamasi yoki savatchadagi narsalar) saqlanib qolishi uchun LocalStorage-dan foydalanish.",
    defaultPrompt: "Foydalanuvchi tanlagan rang mavzusi (Dark/Light mode) brauzer yopilganda ham eslab qolinishi uchun LocalStorage-dan foydalanadigan JavaScript kodini yozib ber. Sahifa ochilganda oldingi mavzu avtomatik yuklansin.",
    tools: ["LocalStorage", "State Persistence", "Web API"],
    duration: "1 Soat"
  },
  {
    id: 18,
    moduleId: 3,
    module: "3-Modul: Holat va Mantiq",
    topic: "Brauzer API lari bilan ishlash",
    assignment: "Joylashuvni aniqlash mantiqini yozish",
    guideline: "Brauzerning o'rnatilgan imkoniyatlari (Geolocation, Audio/Video, Clipboard, Notification API) bilan ishlashni o'rganish.",
    defaultPrompt: "Brauzerning Geolocation API-dan foydalanib foydalanuvchining turgan joyi koordinatalarini (kenglik va uzunlik) aniqlaydigan va xaritada ko'rsatish uchun havolani generatsiya qiladigan sodda interfeysli kod yozib ber.",
    tools: ["Browser APIs", "Geolocation", "Navigator"],
    duration: "1 Soat"
  },
  {
    id: 19,
    moduleId: 3,
    module: "3-Modul: Holat va Mantiq",
    topic: "3-Amaliyot: Interaktiv Frontend Ilova",
    assignment: "Savatcha (Cart) tizimini to'liq ishlash",
    guideline: "Modul amaliyoti. Elektron do'konning eng muhim qismi: mahsulotlarni savatga qo'shish, sonini o'zgartirish, umumiy narxni hisoblash va savatni saqlash mantiqini to'liq yig'ish.",
    defaultPrompt: "E-tijorat sayti uchun savatcha (Shopping Cart) mantiqini noldan yozib ber. Mahsulot qo'shish, sonini oshirish/kamaytirish, o'chirish va umumiy summa (juda chiroyli chegirma mantiqi bilan) hisoblanishi kerak. Barcha o'zgarishlar LocalStorage-da saqlansin.",
    tools: ["E-Commerce UI", "Shopping Cart", "Complex State"],
    duration: "1 Soat"
  },
  {
    id: 20,
    moduleId: 4,
    module: "4-Modul: API va Optimizatsiya",
    topic: "REST va GraphQL API lar bilan ishlash",
    assignment: "Tashqi API dan ma'lumotlarni tortib olish",
    guideline: "Tarmoq so'rovlari asoslari. Brauzerdagi `fetch` yoki `axios` yordamida uzoqdagi serverdan (masalan, JSONPlaceholder yoki ochiq ob-havo ma'lumotlari) ma'lumotlarni olib kelish.",
    defaultPrompt: "Menga ochiq REST API-dan (masalan, JSONPlaceholder yoki tasodifiy foydalanuvchilar API) ma'lumotlarni silliq `fetch` qiladigan, yuklanish jarayonida chiroyli spinner ko'rsatadigan va ma'lumotlarni kartalar ko'rinishida chiqaradigan JavaScript kodini yozib ber.",
    tools: ["REST API", "Fetch API", "Axios"],
    duration: "1 Soat"
  },
  {
    id: 21,
    moduleId: 4,
    module: "4-Modul: API va Optimizatsiya",
    topic: "Asinxron mantiq va xatolarni boshqarish",
    assignment: "API dagi uzilishlarni chiroyli ko'rsatish",
    guideline: "Tarmoq uzilishi, server xatoliklari (500, 404) yoki internet sekinligida dastur qotib qolmasligi uchun `try/catch` bloklari va foydalanuvchiga tushunarli xatolik oynalarini ko'rsatish.",
    defaultPrompt: "API so'rovi yuborilganda xatolik (masalan, internet yo'qligi yoki noto'g'ri manzil) yuzaga kelsa, ilova 'sinib' qolmasdan, foydalanuvchiga juda chiroyli visual 'Xatolik yuz berdi. Qayta urinib ko'ring' (Retry button bilan) interfeysini taqdim etuvchi asinxron kod yoz.",
    tools: ["Async/Await", "Error Handling", "UX Error States"],
    duration: "1 Soat"
  },
  {
    id: 22,
    moduleId: 4,
    module: "4-Modul: API va Optimizatsiya",
    topic: "Ma'lumotlarni keshlashtirish (SWR/React Query)",
    assignment: "API so'rovlarini optimallashtirish",
    guideline: "Bir xil ma'lumotlar uchun qayta-qayta serverga so'rov yubormaslik, sahifani tezkor ko'rsatish va tarmoq trafigini tejash uchun ma'lumotlarni keshda saqlash kutubxonalari.",
    defaultPrompt: "React Query (TanStack Query) yoki SWR yordamida API dan ma'lumotlarni keshlab, orqa fonda yangilab (stale-while-revalidate) turish qanday amalga oshiriladi? Kichik kod misoli bilan uning asosiy afzalligini tushuntirib bering.",
    tools: ["React Query", "SWR", "Caching"],
    duration: "1 Soat"
  },
  {
    id: 23,
    moduleId: 4,
    module: "4-Modul: API va Optimizatsiya",
    topic: "Skeleton yuklanishlar va Loading holatlari",
    assignment: "Ma'lumot kelguncha kutish vizuallarini qo'shish",
    guideline: "Zerikarli 'Yuklanmoqda...' matni o'rniga zamonaviy ilovalardagidek (Facebook, YouTube) kulrang miltillovchi bloklar (Skeleton loaders) yordamida foydalanuvchiga ma'lumotlar deyarli tayyorligini ko'rsatish.",
    defaultPrompt: "Sayt yuklanayotgan paytda foydalaniladigan, silliq animatsiyali va miltillovchi CSS Skeleton loader (kard va matnlar uchun alohida) kodini toza HTML va CSS-da yozib ber. Animatsiyasi silliq pulsatsiyalansin.",
    tools: ["Skeleton Screen", "CSS Shimmer Effect", "Loading UI"],
    duration: "1 Soat"
  },
  {
    id: 24,
    moduleId: 4,
    module: "4-Modul: API va Optimizatsiya",
    topic: "Kodni optimallashtirish va tezlikni oshirish",
    assignment: "Ilovaning ishlash tezligini AI bilan tahlil qilish",
    guideline: "Lighthouse ko'rsatkichlarini yaxshilash, keraksiz qayta chizilishlarni (re-renders) kamaytirish, rasmlarni optimallashtirish va kod hajmini kichraytirish (Minification).",
    defaultPrompt: "Mening sahifam juda sekin yuklanyapti va Lighthouse skori past. Frontend kod tezligini oshirish, rasmlarni yuklashni kechiktirish (lazy loading) va resurslarni optimallashtirish bo'yicha eng muhim 7 ta maslahat va kod namunalarini ber.",
    tools: ["Performance Optimization", "Lighthouse", "Lazy Loading"],
    duration: "1 Soat"
  },
  {
    id: 25,
    moduleId: 4,
    module: "4-Modul: API va Optimizatsiya",
    topic: "4-Amaliyot: API ga ulangan to'liq loyiha",
    assignment: "Haqiqiy API ga ulangan ilova qurish",
    guideline: "Modul amaliy loyihasi. Ob-havo ma'lumotlari, valyuta kurslari yoki kriptovalyutalar narxini real vaqtda kuzatadigan, qidiruv va keshga ega chiroyli ilova yaratish.",
    defaultPrompt: "Menga real vaqtda ishlaydigan 'Crypto Tracker' (kriptovalyuta kurslari) ilovasi kerak. U ochiq API-dan (CoinGecko kabi) eng mashhur 10 ta kriptovalyuta narxlarini tortib olsin, qidiruv tizimiga ega bo'lsin, skeleton yuklanish va xatoliklarni chiroyli ko'rsatib tursin.",
    tools: ["Real-time API", "Financial Dashboard", "Search & Filter"],
    duration: "1 Soat"
  },
  {
    id: 26,
    moduleId: 5,
    module: "5-Modul: Testlash va Deploy",
    topic: "Frontend testlash asoslari",
    assignment: "Komponentlar uchun testlar yozish",
    guideline: "Kodning to'g'ri ishlashini avtomatik tekshirish. Jest va React Testing Library yordamida oddiy tugma yoki hisob-kitob funksiyalarini testlash.",
    defaultPrompt: "Frontendda Unit testlar nima uchun kerak? Menga oddiy hisob-kitob funksiyasi va tugma bosilganda chaqiriladigan callback funksiyasini Jest yordamida testlash uchun namuna kodini yozib ber.",
    tools: ["Jest", "Unit Testing", "React Testing Library"],
    duration: "1 Soat"
  },
  {
    id: 27,
    moduleId: 5,
    module: "5-Modul: Testlash va Deploy",
    topic: "E2E (End-to-End) testlash",
    assignment: "Foydalanuvchi sayohatini to'liq testdan o'tkazish",
    guideline: "Playwright yoki Cypress vositalari yordamida brauzerni avtomatik boshqarib, foydalanuvchining savatga narsa qo'shib sotib olishigacha bo'lgan to'liq jarayonini testlash.",
    defaultPrompt: "Playwright yoki Cypress yordamida saytning login sahifasini va formani to'ldirib jo'natish jarayonini avtomatlashtirilgan tarzda sinovdan o'tkazuvchi E2E test stsenariysi kodini yozib ber.",
    tools: ["Cypress", "Playwright", "E2E Testing"],
    duration: "1 Soat"
  },
  {
    id: 28,
    moduleId: 5,
    module: "5-Modul: Testlash va Deploy",
    topic: "Vercel kabi xostinglarga yuklash",
    assignment: "Loyihani internetda ommaviy ochiq qilish",
    guideline: "Tayyor bo'lgan saytni butun dunyoga ko'rsatish uchun Vercel, Netlify yoki GitHub Pages platformalariga bepul, tezkor va avtomatik deploy qilish.",
    defaultPrompt: "Yaratilgan HTML/CSS/JS (yoki React) loyihamni Vercel platformasiga terminal CLI yoki Github yordamida eng tezkor va oson yo'l bilan yuklash bosqichlarini yozib ber.",
    tools: ["Vercel", "Netlify", "Deployment"],
    duration: "1 Soat"
  },
  {
    id: 29,
    moduleId: 5,
    module: "5-Modul: Testlash va Deploy",
    topic: "CI/CD jarayonlari: Github Actions va AI",
    assignment: "Avtomatik yuklash scriptlarini sozlash",
    guideline: "Har safar kodni o'zgartirib Github-ga yuklaganda (push qilganda) loyihani avtomatik testlab, xatoliklar bo'lmasa serverga yuklaydigan CI/CD konveyerini sozlash.",
    defaultPrompt: "Menga Github-ga kod yuborilganda testlarni ishga tushiradigan va loyihani Vercel-ga avtomatik yuklaydigan (deploy qiladigan) Github Actions `.github/workflows/deploy.yml` fayli shablonini yozib ber.",
    tools: ["Github Actions", "CI/CD", "Automated Workflows"],
    duration: "1 Soat"
  },
  {
    id: 30,
    moduleId: 6,
    module: "6-Modul: Yakuniy bosqich",
    topic: "Yakuniy xulosa va portfolio taqdimoti",
    assignment: "Barcha loyihalarni chiroyli portfolioga jamlash",
    guideline: "Kurs davomida vibecoding orqali yaratilgan 4 ta yirik amaliy loyihani va shaxsiy Landing Page-ni bitta mukammal portfolio loyihasiga birlashtirish, rezyumeni AI yordamida optimallashtirish va taqdimotga tayyorlanish.",
    defaultPrompt: "Men ushbu 30 soatlik Vibecoding kursida yaratgan barcha amaliy loyihalarimni (Landing Page, Admin Dashboard, Shopping Cart, Crypto Tracker) o'z ichiga olgan ajoyib Portfolio saytini qanday loyihalashtirishim kerak? Ish beruvchilarni jalb qiladigan tarzda taqdim etish strategiyasini tuzib ber.",
    tools: ["Portfolio", "Career Prep", "AI Resume Optimization"],
    duration: "1 Soat"
  }
];

// State Manager
let appState = {
  completedHours: [],
  notes: {},
  customTasks: [],
  theme: "dark",
  currentTab: "curriculum", // curriculum, generator, chat, notes
  selectedHourId: 1
};

// Load State from LocalStorage
function loadState() {
  const saved = localStorage.getItem("vibecoding_dashboard_state_v3");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      appState = { ...appState, ...parsed };
    } catch (e) {
      console.error("State loading error:", e);
    }
  }
}

// Save State to LocalStorage
function saveState() {
  localStorage.setItem("vibecoding_dashboard_state_v3", JSON.stringify(appState));
  renderStats();
}

// Switch Tab
function switchTab(tabName) {
  appState.currentTab = tabName;
  saveState();
  
  // Update UI active buttons
  document.querySelectorAll(".sidebar-nav-btn").forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.tab === tabName) btn.classList.add("active");
  });
  
  // Show/Hide views
  document.querySelectorAll(".view-panel").forEach(panel => {
    panel.classList.remove("active");
  });
  document.getElementById(`view-${tabName}`).classList.add("active");
  
  // Render specific content if necessary
  if (tabName === "generator") {
    populateGeneratorSelect();
    generatePrompt();
  } else if (tabName === "notes") {
    populateNotesView();
  }
}

// Render Statistics
function renderStats() {
  const total = curriculum.length;
  const completed = appState.completedHours.length;
  const percentage = Math.round((completed / total) * 100) || 0;
  
  // Update progress numbers
  document.getElementById("stat-completed-count").innerText = `${completed} / ${total}`;
  document.getElementById("stat-percentage").innerText = `${percentage}%`;
  
  // Update Progress Circle (SVG)
  const circle = document.getElementById("progress-circle-svg");
  if (circle) {
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    circle.style.strokeDasharray = circumference;
    const offset = circumference - (percentage / 100) * circumference;
    circle.style.strokeDashoffset = offset;
  }
  
  // Update Level title
  let level = "Yangi Boshlovchi";
  if (percentage >= 20) level = "Vibe Podshohi (Junior)";
  if (percentage >= 50) level = "Katta Vibecoder (Middle)";
  if (percentage >= 80) level = "AI Sehrgari (Senior)";
  if (percentage === 100) level = "Ultimate AI Architect 👑";
  document.getElementById("stat-level-title").innerText = level;
  
  // Update Module-wise achievements
  const modules = [...new Set(curriculum.map(c => c.module))];
  const moduleBadgeGrid = document.getElementById("module-badge-grid");
  if (moduleBadgeGrid) {
    moduleBadgeGrid.innerHTML = "";
    modules.forEach((mod, idx) => {
      const modLessons = curriculum.filter(c => c.module === mod);
      const modCompleted = modLessons.filter(c => appState.completedHours.includes(c.id)).length;
      const modPercent = Math.round((modCompleted / modLessons.length) * 100) || 0;
      const isComplete = modPercent === 100;
      
      const badge = document.createElement("div");
      badge.className = `module-badge-card ${isComplete ? "completed" : ""}`;
      badge.innerHTML = `
        <div class="badge-icon">${isComplete ? "🏆" : "⚡"}</div>
        <div class="badge-info">
          <div class="badge-name">${mod.split(": ")[1] || mod}</div>
          <div class="badge-progress-bar">
            <div class="badge-progress-fill" style="width: ${modPercent}%"></div>
          </div>
          <div class="badge-ratio">${modCompleted}/${modLessons.length} soat (${modPercent}%)</div>
        </div>
      `;
      moduleBadgeGrid.appendChild(badge);
    });
  }
}

// Render Timeline / Grid View of Curriculum
function renderCurriculum(filterModule = "all", searchQuery = "") {
  const container = document.getElementById("curriculum-timeline");
  if (!container) return;
  container.innerHTML = "";
  
  const query = searchQuery.toLowerCase().trim();
  const filtered = curriculum.filter(item => {
    const matchesModule = filterModule === "all" || item.module === filterModule;
    const matchesSearch = item.topic.toLowerCase().includes(query) || 
                          item.assignment.toLowerCase().includes(query) || 
                          item.module.toLowerCase().includes(query);
    return matchesModule && matchesSearch;
  });
  
  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="no-results-card">
        <p class="no-results-title">Qidiruv bo'yicha hech narsa topilmadi 🔍</p>
        <p>Iltimos, boshqa kalit so'z yozib ko'ring yoki boshqa modulni tanlang.</p>
      </div>
    `;
    return;
  }
  
  filtered.forEach(item => {
    const isCompleted = appState.completedHours.includes(item.id);
    const card = document.createElement("div");
    card.className = `lesson-card ${isCompleted ? "completed" : ""}`;
    card.id = `lesson-card-${item.id}`;
    
    card.innerHTML = `
      <div class="lesson-card-header">
        <div class="lesson-num">Soat ${item.id}</div>
        <div class="lesson-tag">${item.module.split(": ")[1] || item.module}</div>
        <div class="lesson-duration">${item.duration}</div>
      </div>
      <h3 class="lesson-topic">${item.topic}</h3>
      <div class="lesson-assignment-title">Amaliy topshiriq:</div>
      <p class="lesson-assignment">${item.assignment}</p>
      
      <div class="lesson-card-actions">
        <label class="custom-checkbox">
          <input type="checkbox" ${isCompleted ? "checked" : ""} onchange="toggleComplete(${item.id})">
          <span class="checkmark"></span>
          Bajarildi
        </label>
        <button class="lesson-btn-view" onclick="openLessonDetails(${item.id})">Batafsil / Prompt</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// Toggle Complete Status for Hour
window.toggleComplete = function(id) {
  const idx = appState.completedHours.indexOf(id);
  if (idx > -1) {
    appState.completedHours.splice(idx, 1);
  } else {
    appState.completedHours.push(id);
    // Visual sparkle/confetti or custom effect trigger can go here
    createSparkle(document.getElementById(`lesson-card-${id}`));
  }
  saveState();
  
  // Re-render elements that depend on progress
  renderStats();
  // Don't re-render list completely to avoid resetting layout/scroll
  const card = document.getElementById(`lesson-card-${id}`);
  if (card) {
    if (appState.completedHours.includes(id)) {
      card.classList.add("completed");
    } else {
      card.classList.remove("completed");
    }
  }
};

// Visual Sparkle Effect
function createSparkle(target) {
  if (!target) return;
  for (let i = 0; i < 8; i++) {
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle-particle";
    sparkle.style.left = `${Math.random() * 80 + 10}%`;
    sparkle.style.top = `${Math.random() * 80 + 10}%`;
    sparkle.style.animationDelay = `${Math.random() * 0.3}s`;
    target.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1000);
  }
}

// Open Details Modal/Overlay for a Lesson
window.openLessonDetails = function(id) {
  const item = curriculum.find(c => c.id === id);
  if (!item) return;
  
  appState.selectedHourId = id;
  saveState();
  
  document.getElementById("modal-title").innerText = `Soat ${item.id}: ${item.topic}`;
  document.getElementById("modal-module").innerText = item.module;
  document.getElementById("modal-guideline").innerText = item.guideline;
  document.getElementById("modal-assignment").innerText = item.assignment;
  
  // Add tools used
  const toolsContainer = document.getElementById("modal-tools");
  toolsContainer.innerHTML = "";
  item.tools.forEach(tool => {
    const span = document.createElement("span");
    span.className = "tool-tag";
    span.innerText = tool;
    toolsContainer.appendChild(span);
  });
  
  // Display standard AI prompt
  document.getElementById("modal-prompt-text").value = item.defaultPrompt;
  
  // Setup notes textarea inside details
  const notesText = document.getElementById("modal-notes-area");
  notesText.value = appState.notes[id] || "";
  
  // Open modal
  const modal = document.getElementById("lesson-modal");
  modal.classList.add("active");
};

// Close Details Modal
window.closeModal = function() {
  const modal = document.getElementById("lesson-modal");
  modal.classList.remove("active");
};

// Save Note from Modal
window.saveModalNote = function() {
  const id = appState.selectedHourId;
  const val = document.getElementById("modal-notes-area").value;
  appState.notes[id] = val;
  saveState();
  
  // Show notification toast
  showToast("Qayd muvaffaqiyatli saqlandi! 💾");
};

// Copy Prompt to Clipboard
window.copyToClipboard = function(elementId) {
  const txtElement = document.getElementById(elementId);
  if (!txtElement) return;
  
  txtElement.select();
  txtElement.setSelectionRange(0, 99999); // For mobile devices
  
  navigator.clipboard.writeText(txtElement.value).then(() => {
    showToast("Prompt nusxalandi! 📋");
  }).catch(err => {
    console.error("Nusxalashda xatolik:", err);
  });
};

// Toast notification helper
function showToast(message) {
  let toast = document.getElementById("toast-container");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast-container";
    document.body.appendChild(toast);
  }
  
  const toastItem = document.createElement("div");
  toastItem.className = "toast-item animate-toast";
  toastItem.innerText = message;
  
  toast.appendChild(toastItem);
  setTimeout(() => {
    toastItem.remove();
  }, 3000);
}

// -------------------------------------------------------------
// Interactive Vibecoding Prompt Generator Engine
// -------------------------------------------------------------
function populateGeneratorSelect() {
  const select = document.getElementById("generator-lesson-select");
  if (!select) return;
  select.innerHTML = "";
  
  curriculum.forEach(item => {
    const opt = document.createElement("option");
    opt.value = item.id;
    opt.innerText = `Soat ${item.id} - ${item.topic.substring(0, 45)}...`;
    if (item.id === appState.selectedHourId) opt.selected = true;
    select.appendChild(opt);
  });
}

window.generatePrompt = function() {
  const lessonId = parseInt(document.getElementById("generator-lesson-select").value);
  const selectedTech = document.getElementById("generator-tech-select").value;
  const extraRequirements = document.getElementById("generator-requirements-input").value;
  
  const lesson = curriculum.find(c => c.id === lessonId);
  if (!lesson) return;
  
  let formattedPrompt = `Siz professional AI frontend arxitektorisiz. Mening ismim Vibecoder va biz birgalikda 'Vibecoding' uslubida yangi loyiha ustida ishlayapmiz.

LOVIHA KONTEKSTI:
- Kurs: 30 Soatlik Frontend Vibecoding Kursi
- Modul: ${lesson.module}
- Soat / Dars: ${lesson.id}-dars (Mavzu: "${lesson.topic}")

ASOSIY TOPSHIRIQ:
Biz hozirgina "${lesson.assignment}" amaliy vazifasiga keldik. 

TEXNOLOGIK STACK / QURILMALAR:
- Afzal ko'rilgan texnologiyalar: ${selectedTech}
- Qo'shimcha asboblar: ${lesson.tools.join(", ")}

MAMLUMOT VA QO'LLANMA:
${lesson.guideline}

${extraRequirements ? `QO'SHIMCHA TALABLAR:
- ${extraRequirements}` : ""}

KOD VA JAVOB FORMATIGA QO'YILADIGAN TALABLAR:
1. Kod to'liq, tayyor drop-in component bo'lsin.
2. Responsivlikka alohida e'tibor bering.
3. Dizaynda premium aesthetics (chiroyli HSL ranglar, shaffof oynasimon/glassmorphic dizayn va mikrotakrorlanuvchi animatsiyalar) qo'llansin.
4. Noto'g'ri integratsiya yoki boilerplate bo'shliqlarsiz kod taqdim etilsin.

Hozir ishga kirishamiz, qadam-baqadam to'liq kodni taqdim et.`;

  document.getElementById("generated-prompt-output").value = formattedPrompt;
};

// -------------------------------------------------------------
// Notes & Code Drafter Tab
// -------------------------------------------------------------
function populateNotesView() {
  const listContainer = document.getElementById("notes-sidebar-list");
  if (!listContainer) return;
  listContainer.innerHTML = "";
  
  curriculum.forEach(item => {
    const hasNote = !!appState.notes[item.id];
    const li = document.createElement("div");
    li.className = `notes-list-item ${item.id === appState.selectedHourId ? "active" : ""} ${hasNote ? "has-note" : ""}`;
    li.onclick = () => selectNotesLesson(item.id);
    li.innerHTML = `
      <div class="note-item-header">
        <span class="note-item-num">Soat ${item.id}</span>
        <span class="note-status-dot"></span>
      </div>
      <div class="note-item-title">${item.topic.substring(0, 30)}...</div>
    `;
    listContainer.appendChild(li);
  });
  
  selectNotesLesson(appState.selectedHourId);
}

function selectNotesLesson(id) {
  appState.selectedHourId = id;
  
  // Highlight active
  document.querySelectorAll(".notes-list-item").forEach(item => {
    item.classList.remove("active");
  });
  // Note elements are loaded dynamically, so let's find the active one
  const items = document.querySelectorAll(".notes-list-item");
  const lesson = curriculum.find(c => c.id === id);
  if (lesson) {
    const idx = curriculum.findIndex(c => c.id === id);
    if (items[idx]) items[idx].classList.add("active");
    
    document.getElementById("note-editor-title").innerText = `Soat ${id}: ${lesson.topic}`;
    document.getElementById("note-editor-assignment").innerText = `Topshiriq: ${lesson.assignment}`;
    
    const editor = document.getElementById("note-main-editor");
    editor.value = appState.notes[id] || "";
  }
}

window.saveActiveNote = function() {
  const id = appState.selectedHourId;
  const editorVal = document.getElementById("note-main-editor").value;
  
  appState.notes[id] = editorVal;
  saveState();
  
  // Refresh sidebar indicator without reloading everything
  populateNotesView();
  showToast("Qayd va kod muvaffaqiyatli saqlandi! 💾");
};

// -------------------------------------------------------------
// Interactive Vibe Chat Simulator
// -------------------------------------------------------------
const botResponses = {
  greeting: "Assalomu alaykum, aziz Vibecoder! Bugun AI yordamida qaysi frontend modulini birgalikda zabt etamiz? Menga o'z promptlaringizni yuboring, men ularni professional darajada baholab, qanday yaxshilash mumkinligini ko'rsatib beraman. ⚡",
  critique: [
    "Juda yaxshi urinish! Lekin bu prompt ancha umumiy. Undan ko'ra: 'Menga 3 ta ustunli responsive grid ber' o'rniga, qaysi breakpointlar (sm, md, lg) ishlatilishi kerakligini va qanday hover effektlari bo'lishini aniq yozing. Keyingi safar sinab ko'ring!",
    "Ajoyib! Kontekstni juda chiroyli beribsiz. Agar kod strukturasi haqida batafsil ma'lumot (masalan, 'Zustand-da global state uchun store yoz') qo'shsangiz, natija 100% ideal bo'ladi.",
    "Voy, bu prompt mukammal! AI bu prompt orqali hech qanday xatolarsiz to'liq va responsiv dizayn chiqarib beradi. Kodlashni boshlashingiz mumkin! 🚀"
  ]
};

window.sendChatMessage = function() {
  const input = document.getElementById("chat-user-input");
  const text = input.value.trim();
  if (!text) return;
  
  appendMessage(text, "user");
  input.value = "";
  
  // Show bot typing indicator
  const typingId = appendTypingIndicator();
  
  setTimeout(() => {
    document.getElementById(typingId).remove();
    // Choose appropriate critique response
    let responseText = "";
    if (text.length < 25) {
      responseText = "⚠️ promptingiz juda qisqa bo'lib qoldi! AI ga yaxshiroq tushuntirish uchun loyiha nomi, texnologik stack va kutilayotgan dizayn aesthetics (glassmorphism, ranglar HSL, animatsiyalar) haqida batafsilroq ma'lumot kiriting. Misol uchun generator sahifasidagi promptlarni ko'rishingiz mumkin.";
    } else {
      const idx = Math.floor(Math.random() * botResponses.critique.length);
      responseText = botResponses.critique[idx];
    }
    appendMessage(responseText, "bot");
  }, 1200);
};

function appendMessage(text, sender) {
  const container = document.getElementById("chat-messages-box");
  if (!container) return;
  
  const msg = document.createElement("div");
  msg.className = `chat-msg-wrapper ${sender}`;
  
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  msg.innerHTML = `
    <div class="chat-msg-bubble">
      <div class="chat-msg-sender">${sender === "user" ? "Siz (Vibecoder)" : "AI Tutor"}</div>
      <div class="chat-msg-text">${escapeHtml(text)}</div>
      <div class="chat-msg-time">${time}</div>
    </div>
  `;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
}

function appendTypingIndicator() {
  const container = document.getElementById("chat-messages-box");
  if (!container) return "";
  
  const id = `typing-${Date.now()}`;
  const msg = document.createElement("div");
  msg.id = id;
  msg.className = "chat-msg-wrapper bot typing";
  msg.innerHTML = `
    <div class="chat-msg-bubble">
      <div class="chat-msg-sender">AI Tutor</div>
      <div class="typing-indicator">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
  return id;
}

function escapeHtml(string) {
  return String(string).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Global Filter for Curriculum
window.filterCurriculumByModule = function(moduleName, element) {
  document.querySelectorAll(".module-filter-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  element.classList.add("active");
  
  const searchVal = document.getElementById("curriculum-search").value;
  renderCurriculum(moduleName, searchVal);
};

// -------------------------------------------------------------
// Core Initialization on Document Ready
// -------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  
  // Theme initialization
  if (appState.theme === "light") {
    document.body.classList.add("light-mode");
    document.getElementById("theme-toggle-btn").innerText = "🌙 Qorong'u";
  } else {
    document.body.classList.remove("light-mode");
    document.getElementById("theme-toggle-btn").innerText = "☀️ Yorug'";
  }
  
  // Tab initialization
  switchTab(appState.currentTab);
  
  // Render core elements
  renderStats();
  renderCurriculum();
  
  // Attach Search Event Listener
  const searchInput = document.getElementById("curriculum-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const activeFilter = document.querySelector(".module-filter-btn.active");
      const mod = activeFilter ? activeFilter.dataset.module : "all";
      renderCurriculum(mod, e.target.value);
    });
  }
  
  // Initialize AI chatbot
  appendMessage(botResponses.greeting, "bot");
});

// Theme Toggler
window.toggleTheme = function() {
  if (document.body.classList.contains("light-mode")) {
    document.body.classList.remove("light-mode");
    appState.theme = "dark";
    document.getElementById("theme-toggle-btn").innerText = "☀️ Yorug'";
  } else {
    document.body.classList.add("light-mode");
    appState.theme = "light";
    document.getElementById("theme-toggle-btn").innerText = "🌙 Qorong'u";
  }
  saveState();
};
