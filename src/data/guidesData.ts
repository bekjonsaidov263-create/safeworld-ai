import type {EmergencyGuideContent, EmergencyGuideId, Language} from '../types/safety';

const uzGuides: Record<EmergencyGuideId, EmergencyGuideContent> = {
  earthquakes: {
    id: 'earthquakes',
    title: 'Zilzilalar',
    summary: "Yer silkinishi boshlanganda birinchi soniyalarda to'g'ri qaror qabul qilish hayotni saqlaydi.",
    before: [
      "Xonadondagi og'ir javon, shkaf va televizorlarni devorga mahkamlang.",
      "Har bir xonada xavfsiz joylarni aniqlang: mustahkam stol osti yoki ichki tayanch devor burchagi.",
      "Favqulodda sumka tayyorlang: suv, 3 kunlik oziq-ovqat, fonar, batareykalar, dorixona qutisi, hujjat nusxalari va hushtak.",
      "Gaz, suv va elektr energiyasini tez o'chirish jo'mraklari qayerda joylashganini oila a'zolariga ko'rsating.",
    ],
    during: [
      "«Yoting — Yopining — Ushlab turing» qoidasiga amal qiling: tizzalang, bosh va bo'yningizni qo'l bilan yoping, mustahkam stol ostiga kiring.",
      "Deraza, oyna, tashqi devor va qulashi mumkin bo'lgan buyumlardan uzoqlashing.",
      "Bino ichida bo'lsangiz, silkinish to'xtaguncha tashqariga yugurmang va zinapoya yoki liftdan foydalanmang.",
      "Ko'chada bo'lsangiz, binolar, daraxtlar, elektr simlari va ko'priklardan uzoqroq ochiq maydonga o'ting.",
    ],
    after: [
      "O'zingiz va yaqinlaringizda jarohat bor-yo'qligini tekshiring; og'ir jarohatlanganlarni zarurat bo'lmasa siljitmang.",
      "Gaz hidi sezilsa, elektr tugmalarini yoqmang, gugurt chaqmang — darhol gazni yoping va binoni tark eting.",
      "Liftdan foydalanmang, zinapoya orqali xotirjamlik bilan chiqing va takroriy silkinishlarga (aftershok) tayyor turing.",
      "Telefon tarmoqlarini band qilmaslik uchun yaqinlarga qo'ng'iroq o'rniga qisqa SMS xabar yuboring.",
    ],
    warnings: [
      "Zilzilani oldindan aniq bashorat qilib bo'lmaydi — tasdiqlanmagan mish-mishlarga ishonmang.",
      "Silkinish paytida eshik kesakisi ostida turish eski usul bo'lib, zamonaviy binolarda stol ostidan ko'ra xavfliroq bo'lishi mumkin.",
    ],
  },
  floods: {
    id: 'floods',
    title: 'Toshqinlar va sel',
    summary: "Suv sathining tez ko'tarilishi va sel oqimi qisqa vaqtda yo'llar hamda uylarni bosishi mumkin.",
    before: [
      "Yashash hududingizning sel yoki daryo toshqini xavfi xaritasini o'rganing.",
      "Muhim hujjatlar va qimmatli buyumlarni suv o'tkazmaydigan paketlarda yuqori javonlarda saqlang.",
      "Uy atrofidagi ariq va drenaj quvurlarini muntazam tozalab turing.",
      "Oldindan balandroq joyga evakuatsiya qilish yo'lini belgilab oling.",
    ],
    during: [
      "Suv ko'tarila boshlasa, darhol balandroq joyga yoki binoning yuqori qavatlariga chiqing.",
      "Atigi 15 sm chuqurlikdagi tez oqayotgan suv ham odamni yiqitishi, 30–60 sm suv esa avtomobilni oqizib ketishi mumkin.",
      "Suv bosgan ko'chalar, yerosti yo'llari va ko'priklardan piyoda ham, mashinada ham o'tmang.",
      "Elektr jihozlari va taqsimlash qutisiga suv tegish xavfi bo'lsa, elektrni oldindan o'chiring.",
    ],
    after: [
      "Rasmiy ruxsat berilmaguncha suv bosgan uyga qaytib kirmang — poydevor va devorlar zarar ko'rgan bo'lishi mumkin.",
      "Toshqin suvi tekkan oziq-ovqat va jo'mrak suvini qaynatmasdan yoki tekshirmasdan iste'mol qilmang.",
      "Uzilgan elektr simlari va ko'chib tushgan daraxtlarga yaqinlashmang.",
    ],
    warnings: [
      "Avtomobil suvda to'xtab qolsa, darhol mashinani tark etib baland joyga chiqing.",
      "Sel oqimi paytida daryo va soy o'zanlariga suratga olish yoki tomosha qilish uchun yaqinlashmang.",
    ],
  },
  fires: {
    id: 'fires',
    title: "Yong'inlar",
    summary: "Yong'in paytida eng katta xavf alanga emas, balki zaharli tutun va kislorod yetishmovchiligidir.",
    before: [
      "Har bir xonaga tutun detektorlari o'rnating va batareyalarini yiliga ikki marta tekshiring.",
      "Uyda yong'in o'chirgich saqlang va undan foydalanishni oila a'zolariga o'rgating.",
      "Evakuatsiya chiqish yo'llari va balkonlarni ortiqcha buyumlar bilan to'sib qo'ymang.",
    ],
    during: [
      "Kichik yong'inni darhol o'chira olmasangiz, vaqt yo'qotmay xonani tark eting va 101 yoki 112 ga qo'ng'iroq qiling.",
      "Tutun yuqoriga ko'tariladi — polga yaqin egilib yoki emaklab harakatlaning, og'iz-burunni nam mato bilan yoping.",
      "Yopiq eshikni ochishdan oldin qo'l orqasi bilan haroratini tekshiring: issiq bo'lsa, eshikni ochmang.",
      "Kiyimingizga o't tushsa: «To'xtang, yoting va yumalang» — yugurmang, aks holda olov kuchayadi.",
    ],
    after: [
      "O't o'chiruvchilar ruxsat bermaguncha yong'in bo'lgan binoga qaytmang.",
      "Nafas qisishi, kuyish yoki bosh aylanishi sezilsa, darhol 103 tez tibbiy yordamga murojaat qiling.",
    ],
    warnings: [
      "Yog' yoki elektr jihozlaridan chiqqan yong'inga hech qachon suv sepmang!",
      "Yong'in vaqtida liftdan foydalanish qat'iyan man etiladi.",
    ],
  },
  winds: {
    id: 'winds',
    title: 'Kuchli shamollar',
    summary: "Kuchli shamol va bo'ron reklama taxtalari, daraxt shoxlari va tom qoplamalarini uchirib yuborishi mumkin.",
    before: [
      "Balkon va hovlidagi yengil buyumlar, gullar va mebellarni mahkamlang yoki ichkariga oling.",
      "Deraza va eshiklarning mahkam yopilishini tekshiring.",
      "Mobil telefon va quvvat banklarini oldindan zaryadlang.",
    ],
    during: [
      "Bino ichida qoling, derazalardan uzoqroq ichki xonaga o'ting.",
      "Ko'chada bo'lsangiz, daraxtlar, reklama ustunlari, qurilish maydonlari va elektr liniyalaridan uzoqlashing.",
      "Avtomobilni daraxt va simyog'ochlar ostida emas, ochiq va xavfsiz joyda to'xtating.",
    ],
    after: [
      "Uzilib yotgan elektr simlariga aslo tegmang va ulardan kamida 10 metr masofa saqlang.",
      "Shikastlangan binolar va osilib qolgan tom qismlari ostidan o'tmang.",
    ],
    warnings: [
      "Chang bo'roni paytida ko'rish masofasi keskin pasayadi — avtomobil tezligini kamaytiring yoki xavfsiz joyda to'xtang.",
    ],
  },
  heat: {
    id: 'heat',
    title: 'Haddan tashqari issiqlik',
    summary: "Jazirama issiq organizmning suvsizlanishiga va hayot uchun xavfli issiqlik urishiga olib kelishi mumkin.",
    before: [
      "Kunduzgi eng issiq soatlarda (11:00–17:00) deraza pardalarini yoping.",
      "Uyda yetarli ichimlik suvi zaxirasini saqlang.",
      "Keksa yoshdagi qarindoshlar va bolalar holatidan muntazam xabar olib turing.",
    ],
    during: [
      "Chanqamagan bo'lsangiz ham muntazam suv iching; kofeinli va shakarli ichimliklarni kamaytiring.",
      "Ochiq rangli, keng va tabiiy matodan tikilgan kiyim hamda bosh kiyim kiying.",
      "Tushlik paytidagi quyosh ostida og'ir jismoniy mehnat va sportdan saqlaning.",
      "Salqin xonalar, konditsioner yoki ho'l sochiq yordamida tana haroratini tushiring.",
    ],
    after: [
      "Bosh aylanishi, ko'ngil aynishi, terining qizarishi yoki hushdan ketish belgilari paydo bo'lsa, darhol salqin joyga o'tib 103 ga qo'ng'iroq qiling.",
    ],
    warnings: [
      "Hech qachon bolalar, keksalar yoki uy hayvonlarini qulflangan avtomobil ichida bir necha daqiqaga ham qoldirmang!",
    ],
  },
  cold: {
    id: 'cold',
    title: 'Haddan tashqari sovuq',
    summary: "Qattiq sovuq va qor bo'roni muzlash, gipotermiya va isitish tizimidagi uzilish xavfini oshiradi.",
    before: [
      "Eshik va deraza tirqishlarini izolyatsiya qiling, isitish uskunalarini mutaxassisga tekshirtiring.",
      "Avtomobilga qishki shinalar, belkurak, issiq adyol va zaxira quvvat manbai qo'ying.",
    ],
    during: [
      "Bir necha yupqa qatlamli issiq kiyim kiying; bosh kiyim, qo'lqop va suv o'tkazmaydigan poyabzaldan foydalaning.",
      "Oyoq-qo'llar uvishsa yoki rangi oqarsa, ishqalamang — iliq xonaga kiring va asta-sekin isining.",
      "Isitish uchun gaz plitasi yoki yopiq xonada ko'mir pechidan xavfsiz shamollatishsiz foydalanmang (is gazi xavfi).",
    ],
    after: [
      "Suv quvurlari muzlab qolgan bo'lsa, ochiq olov bilan eritmang — issiq mato yoki fen ishlating.",
      "Muzlagan yo'llarda yiqilishdan saqlaning va qo'shnilaringiz, ayniqsa yolg'iz keksalardan xabar oling.",
    ],
    warnings: [
      "Is gazi (CO) hidsiz va ko'rinmas bo'lib, o'limga olib kelishi mumkin — isitish pechlari mo'risini muntazam tekshiring.",
    ],
  },
};

const ruGuides: Record<EmergencyGuideId, EmergencyGuideContent> = {
  earthquakes: {
    id: 'earthquakes',
    title: 'Землетрясения',
    summary: 'Правильные действия в первые секунды толчков спасают жизнь и снижают риск травм.',
    before: [
      'Закрепите тяжёлые шкафы, полки и технику к стенам.',
      'Определите безопасные места в каждой комнате: под прочным столом или у внутренней несущей стены.',
      'Соберите тревожный чемоданчик: вода, еда на 3 дня, фонарик, аптечка, копии документов и свисток.',
    ],
    during: [
      'Принцип «Упади — Укройся — Держись»: опуститесь на колени, закройте голову и шею, укройтесь под крепким столом.',
      'Держитесь подальше от окон, зеркал, внешних стен и тяжёлых предметов.',
      'Не пользуйтесь лифтом и не выбегайте на лестницу во время сильной тряски.',
    ],
    after: [
      'Проверьте наличие травм и при утечке газа не включайте свет и не зажигайте огонь.',
      'Покиньте здание по лестнице и будьте готовы к повторным толчкам (афтершокам).',
      'Используйте SMS вместо звонков, чтобы не перегружать мобильную сеть.',
    ],
    warnings: [
      'Землетрясения невозможно предсказать заранее — доверяйте только официальным сейсмическим службам.',
    ],
  },
  floods: {
    id: 'floods',
    title: 'Наводнения и сели',
    summary: 'Быстрый подъём воды угрожает жизни и разрушает дороги за считанные минуты.',
    before: [
      'Узнайте, находится ли ваш район в зоне подтопления, и составьте маршрут эвакуации на возвышенность.',
      'Храните документы в водонепроницаемых пакетах.',
    ],
    during: [
      'Немедленно поднимитесь на возвышенность или верхние этажи здания.',
      'Не переходите и не переезжайте потоки воды: 15 см быстрой воды могут сбить с ног, 30–60 см уносят автомобиль.',
      'Отключите электричество и газ, если вода приближается к дому.',
    ],
    after: [
      'Не возвращайтесь в здание до официального разрешения спасателей.',
      'Не пейте некипячёную воду и не используйте продукты, контактировавшие с паводковой водой.',
    ],
    warnings: [
      'Если автомобиль заглох в воде, немедленно покиньте его и выберитесь на возвышенность.',
    ],
  },
  fires: {
    id: 'fires',
    title: 'Пожары',
    summary: 'Главную опасность при пожаре представляет токсичный дым и потеря видимости.',
    before: [
      'Установите датчики дыма и регулярно проверяйте батареи.',
      'Держите огнетушитель в доступном месте и не захламляйте пути эвакуации.',
    ],
    during: [
      'При невозможности быстро потушить очаг немедленно выйдите и позвоните 101 или 112.',
      'Двигайтесь пригнувшись к полу, где меньше дыма, прикрыв нос и рот влажной тканью.',
      'Проверьте дверь тыльной стороной ладони перед открытием: если горячая — не открывайте.',
    ],
    after: [
      'Не возвращайтесь в помещение до разрешения пожарной службы.',
      'При признаках отравления дымом срочно вызовите скорую помощь (103).',
    ],
    warnings: [
      'Никогда не тушите горящее масло или электроприборы водой и не пользуйтесь лифтом при пожаре.',
    ],
  },
  winds: {
    id: 'winds',
    title: 'Сильный ветер',
    summary: 'Ураганные порывы способны срывать кровлю, валить деревья и обрывать провода.',
    before: [
      'Уберите или закрепите предметы на балконах и во дворах.',
      'Зарядите телефоны и внешние аккумуляторы.',
    ],
    during: [
      'Оставайтесь в помещении подальше от окон.',
      'На улице держитесь вдали от деревьев, рекламных щитов и линий электропередачи.',
    ],
    after: [
      'Не приближайтесь к оборванным проводам ближе 10 метров.',
      'Остерегайтесь нависающих конструкций и повреждённых деревьев.',
    ],
    warnings: [
      'Во время пыльной бури снизьте скорость автомобиля и при необходимости остановитесь на обочине.',
    ],
  },
  heat: {
    id: 'heat',
    title: 'Экстремальная жара',
    summary: 'Аномальная жара быстро приводит к обезвоживанию и тепловому удару.',
    before: [
      'Зашторьте окна на солнечной стороне и подготовьте запас питьевой воды.',
    ],
    during: [
      'Пейте воду регулярно, избегайте тяжёлых нагрузок на солнце с 11:00 до 17:00.',
      'Носите светлую свободную одежду и головной убор.',
    ],
    after: [
      'При головокружении, тошноте или высокой температуре тела срочно перейдите в тень и вызовите 103.',
    ],
    warnings: [
      'Никогда не оставляйте детей, пожилых людей и животных в закрытом автомобиле даже на минуту.',
    ],
  },
  cold: {
    id: 'cold',
    title: 'Экстремальный холод',
    summary: 'Сильные морозы повышают риск обморожения, переохлаждения и отравления угарным газом.',
    before: [
      'Утеплите окна и двери, проверьте исправность отопительных приборов и дымоходов.',
    ],
    during: [
      'Одевайтесь многослойно, защищайте голову, руки и ноги от влаги.',
      'При онемении кожи не растирайте её — согревайтесь постепенно в тёплом помещении.',
    ],
    after: [
      'Не отогревайте замёрзшие трубы открытым огнём.',
      'Навещайте пожилых соседей в период сильных морозов.',
    ],
    warnings: [
      'Не используйте газовые плиты для обогрева помещения без вентиляции — опасность смертельного отравления угарным газом (CO).',
    ],
  },
};

const enGuides: Record<EmergencyGuideId, EmergencyGuideContent> = {
  earthquakes: {
    id: 'earthquakes',
    title: 'Earthquakes',
    summary: 'Immediate protective action during the first seconds of shaking reduces injury risk dramatically.',
    before: [
      'Anchor tall bookcases, wardrobes, and TVs to wall studs.',
      'Identify safe spots in each room: under a sturdy desk or against an interior load-bearing wall.',
      'Prepare an emergency kit with 3 days of water, non-perishable food, flashlight, first aid, and copies of documents.',
    ],
    during: [
      'Drop, Cover, and Hold On: get onto your hands and knees, cover your head and neck, and shelter under sturdy furniture.',
      'Stay away from glass windows, mirrors, exterior walls, and hanging objects.',
      'Stay indoors until shaking stops; never use elevators.',
    ],
    after: [
      'Check for injuries and expect aftershocks.',
      'If you smell gas, shut off the main valve if safe, do not flip electrical switches, and evacuate.',
      'Use text messages rather than voice calls to keep lines clear for emergencies.',
    ],
    warnings: [
      'Earthquakes cannot be predicted in advance. Rely on verified seismic data and preparedness.',
    ],
  },
  floods: {
    id: 'floods',
    title: 'Floods & Flash Floods',
    summary: 'Fast-moving water can inundate roads and lower floors within minutes.',
    before: [
      'Know local flood zones and plan an evacuation route to higher ground.',
      'Keep critical documents in waterproof pouches.',
    ],
    during: [
      'Move immediately to higher ground or upper building floors.',
      'Never walk or drive through floodwaters: 15 cm of fast water can knock you down; 30–60 cm can sweep a car away.',
      'Turn off electricity at the main breaker if water threatens outlets.',
    ],
    after: [
      'Wait for official clearance before re-entering flooded structures.',
      'Avoid tap water and food that came into contact with floodwater until declared safe.',
    ],
    warnings: [
      'If your vehicle stalls in rising water, abandon it immediately and move to higher ground.',
    ],
  },
  fires: {
    id: 'fires',
    title: 'Fires',
    summary: 'Toxic smoke and heat spread faster than flames; rapid evacuation is critical.',
    before: [
      'Install smoke alarms in every bedroom and test batteries twice a year.',
      'Keep hallways and exits clear and store a working fire extinguisher.',
    ],
    during: [
      'If a fire cannot be extinguished immediately, evacuate and call emergency services (101 / 112).',
      'Crawl low under smoke and cover your nose and mouth with a damp cloth.',
      'Check closed doors with the back of your hand before opening; if hot, use an alternate exit.',
    ],
    after: [
      'Do not re-enter the structure until firefighters declare it safe.',
      'Seek immediate medical care for smoke inhalation or burns.',
    ],
    warnings: [
      'Never pour water on grease or electrical fires, and never use elevators during a fire.',
    ],
  },
  winds: {
    id: 'winds',
    title: 'Strong Winds & Storms',
    summary: 'High wind gusts can topple trees, tear roofing, and bring down power lines.',
    before: [
      'Secure outdoor furniture, balcony items, and loose objects.',
      'Charge mobile phones and backup power banks.',
    ],
    during: [
      'Stay indoors away from windows and glass doors.',
      'If outdoors, keep clear of trees, billboards, scaffolding, and overhead lines.',
    ],
    after: [
      'Stay at least 10 meters away from downed power lines and report them.',
      'Watch for unstable roofs and broken branches.',
    ],
    warnings: [
      'During dust storms or severe gusts, pull safely off the road and turn off headlights if stopped so others do not rear-end you.',
    ],
  },
  heat: {
    id: 'heat',
    title: 'Extreme Heat',
    summary: 'Prolonged heatwaves rapidly cause dehydration, heat exhaustion, and heatstroke.',
    before: [
      'Close blinds during peak sun hours and store plenty of drinking water.',
    ],
    during: [
      'Drink water consistently, avoid strenuous activity outdoors between 11:00 and 17:00.',
      'Wear loose, light-colored clothing and shade your head.',
    ],
    after: [
      'If someone shows confusion, dizziness, or stops sweating, move them to shade, cool them down, and call medical emergency services.',
    ],
    warnings: [
      'Never leave children, elderly relatives, or pets inside a parked vehicle, even for a minute.',
    ],
  },
  cold: {
    id: 'cold',
    title: 'Extreme Cold',
    summary: 'Sub-zero conditions create frostbite, hypothermia, and carbon monoxide risks.',
    before: [
      'Seal window drafts, inspect heating vents, and stock winter car supplies.',
    ],
    during: [
      'Dress in dry insulating layers and protect fingers, toes, and ears.',
      'If skin goes numb, warm it gradually indoors—never rub frostbitten areas.',
    ],
    after: [
      'Never thaw frozen pipes with an open flame.',
      'Check on elderly neighbors during severe cold snaps.',
    ],
    warnings: [
      'Never use gas stoves or unvented fuel heaters indoors without ventilation due to lethal carbon monoxide (CO) risk.',
    ],
  },
};

export const EMERGENCY_GUIDES_BY_LANG: Record<Language, Record<EmergencyGuideId, EmergencyGuideContent>> = {
  uz: uzGuides,
  ru: ruGuides,
  en: enGuides,
};

export const GUIDE_ORDER: EmergencyGuideId[] = ['earthquakes', 'floods', 'fires', 'winds', 'heat', 'cold'];
