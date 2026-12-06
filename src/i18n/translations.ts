import type {Language} from '../types/safety';

export interface Translations {
  appName: string;
  appTagline: string;
  nav: {
    dashboard: string;
    weather: string;
    earthquakes: string;
    assistant: string;
    guides: string;
    notifications: string;
    settings: string;
  };
  common: {
    loading: string;
    refresh: string;
    retry: string;
    search: string;
    selectCity: string;
    addLocation: string;
    designatedLocations: string;
    designatedOnlyNotice: string;
    useMyLocation: string;
    locationPrivacyNote: string;
    apiUnavailable: string;
    noData: string;
    openOriginalSource: string;
    source: string;
    updatedAt: string;
    km: string;
    kmh: string;
    mm: string;
    hpa: string;
    emergencyBannerTitle: string;
    emergencyNumbersShort: string;
    viewAll: string;
    askAi: string;
    demoLabel: string;
    forecastOnlyBadge: string;
    officialWarningDistinction: string;
    preciseLocationHidden: string;
    gpsPermissionDenied: string;
    gpsNotSupported: string;
    gpsRequesting: string;
    regionDetected: string;
    remove: string;
    active: string;
  };
  dashboard: {
    welcomeTitle: string;
    welcomeSubtitle: string;
    designatedScopeBadge: string;
    currentWeatherTitle: string;
    hourlyCurveTitle: string;
    weatherRiskTitle: string;
    recentEarthquakesTitle: string;
    notificationsTitle: string;
    quickGuidesTitle: string;
    riskLow: string;
    riskModerate: string;
    riskHigh: string;
    noRecentQuakesInRadius: string;
    magnitudeLabel: string;
    depthLabel: string;
    distanceLabel: string;
    feelsLike: string;
    wind: string;
    windDirection: string;
    humidity: string;
    precipitation: string;
  };
  weather: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchingCities: string;
    noCitiesFound: string;
    popularCities: string;
    currentConditions: string;
    temperature: string;
    feelsLike: string;
    windSpeed: string;
    windGusts: string;
    windCompass: string;
    precipitation: string;
    humidity: string;
    pressure: string;
    cloudCover: string;
    forecastRiskTitle: string;
    forecastVsOfficialTitle: string;
    forecastVsOfficialBody: string;
    noForecastWarnings: string;
    hourlyForecast: string;
    dailyForecast: string;
    precipProb: string;
    eventFinderTitle: string;
    eventFinderSubtitle: string;
    eventSearchPlaceholder: string;
    eventNotMatched: string;
    eventNoWindows7d: string;
    eventDurationHours: string;
    eventTypes: {
      rain: string;
      snow: string;
      wind: string;
      clear: string;
      storm: string;
      frost: string;
      heat: string;
    };
  };
  earthquakes: {
    title: string;
    subtitle: string;
    window7d: string;
    window30d: string;
    window90d: string;
    minMagAll: string;
    minMag25: string;
    minMag40: string;
    mapTitle: string;
    listTitle: string;
    totalEvents: string;
    maxMagnitude: string;
    nearestEvent: string;
    monitoringRadius: string;
    magnitude: string;
    location: string;
    dateTime: string;
    depth: string;
    distance: string;
    usgsLink: string;
    noMatchingQuakes: string;
    cannotPredictNote: string;
    tsunamiFlag: string;
  };
  assistant: {
    title: string;
    subtitle: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    inputPlaceholder: string;
    send: string;
    thinking: string;
    clearChat: string;
    includeContextLabel: string;
    quickPromptsTitle: string;
    quickPrompts: string[];
    welcomeMessage: string;
    errorMissingKey: string;
    errorGeneric: string;
  };
  guides: {
    title: string;
    subtitle: string;
    beforeTitle: string;
    duringTitle: string;
    afterTitle: string;
    warningsTitle: string;
    emergencyContactsTitle: string;
    emergencyContactsNote: string;
    checklistProgress: string;
  };
  notifications: {
    title: string;
    subtitle: string;
    filterAll: string;
    filterReal: string;
    filterDemo: string;
    demoBannerTitle: string;
    demoBannerBody: string;
    emptyState: string;
    realWeatherSource: string;
    realSeismicSource: string;
    demoSource: string;
  };
  settings: {
    title: string;
    subtitle: string;
    languageSection: string;
    languageDesc: string;
    appearanceSection: string;
    appearanceDesc: string;
    lightMode: string;
    darkMode: string;
    locationSection: string;
    locationDesc: string;
    currentSelectedLocation: string;
    savedLocationsTitle: string;
    manualCityTitle: string;
    notificationsSection: string;
    notificationsDesc: string;
    toggleWeatherAdvisories: string;
    toggleSeismicAlerts: string;
    toggleDemoNotifications: string;
    seismicRadiusLabel: string;
  };
}

const uz: Translations = {
  appName: 'SafeWorld AI',
  appTagline: 'Hududiy xavfsizlik va ofatlar monitoringi markazi',
  nav: {
    dashboard: 'Boshqaruv markazi',
    weather: 'Ob-havo',
    earthquakes: 'Zilzilalar',
    assistant: 'AI Yordamchi',
    guides: "Qo'llanmalar",
    notifications: 'Bildirishnomalar',
    settings: 'Sozlamalar',
  },
  common: {
    loading: "Ma'lumotlar yuklanmoqda...",
    refresh: 'Yangilash',
    retry: 'Qayta urinish',
    search: 'Qidirish',
    selectCity: 'Joylashuvni boshqarish',
    addLocation: "Joylashuv qo'shish",
    designatedLocations: 'Belgilangan joylashuvlar',
    designatedOnlyNotice: "Barcha ob-havo, zilzila va xavf ma'lumotlari faqat belgilangan hududingiz bo'yicha ko'rsatiladi.",
    useMyLocation: 'Mening hududimni aniqlash',
    locationPrivacyNote: "Aniq koordinatalaringiz ommaga ko'rsatilmaydi va faqat qurilmangizda saqlanadi.",
    apiUnavailable: "Hozircha tashqi manbadan ma'lumot olib bo'lmadi. Birozdan so'ng qayta urinib ko'ring.",
    noData: "Ma'lumot mavjud emas",
    openOriginalSource: 'USGS manbasi',
    source: 'Manba',
    updatedAt: 'Yangilangan',
    km: 'km',
    kmh: 'km/soat',
    mm: 'mm',
    hpa: 'gPa',
    emergencyBannerTitle: 'Shoshilinch yordam',
    emergencyNumbersShort: "112 Yagona · 101 Yong'in · 103 Tez yordam · 1050 FVV",
    viewAll: "Barchasini ko'rish",
    askAi: "AI yordamchidan so'rash",
    demoLabel: 'Namuna (Demo)',
    forecastOnlyBadge: 'Ob-havo prognozi tahlili',
    officialWarningDistinction:
      "Bu ko'rsatkichlar Open-Meteo meteorologik prognoziga asoslangan bo'lib, rasmiy davlat favqulodda ogohlantirishi emas.",
    preciseLocationHidden: 'Aniq GPS koordinatalar maxfiy saqlanadi',
    gpsPermissionDenied: "Joylashuvga ruxsat berilmadi. Shaharni qo'lda qo'shishingiz mumkin.",
    gpsNotSupported: "Brauzeringiz geolokatsiyani qo'llab-quvvatlamaydi.",
    gpsRequesting: 'Hudud aniqlanmoqda...',
    regionDetected: 'Hudud aniqlandi',
    remove: "O'chirish",
    active: 'Faol',
  },
  dashboard: {
    welcomeTitle: 'Hududiy xavfsizlik holati',
    welcomeSubtitle:
      "Faqat siz belgilagan hudud bo'yicha real Open-Meteo ob-havo prognozi, USGS seysmik kuzatuvi va amaliy xavfsizlik yo'riqnomalari.",
    designatedScopeBadge: 'Belgilangan hudud rejimi',
    currentWeatherTitle: 'Joriy ob-havo holati',
    hourlyCurveTitle: '12 soatlik harorat dinamikasi',
    weatherRiskTitle: 'Ob-havo xavf ko‘rsatkichlari',
    recentEarthquakesTitle: 'Hudud atrofidagi zilzilalar',
    notificationsTitle: 'Hududiy bildirishnomalar',
    quickGuidesTitle: 'Tezkor xavfsizlik qo‘llanmalari',
    riskLow: 'Past xavf',
    riskModerate: "O'rtacha xavf",
    riskHigh: 'Yuqori xavf',
    noRecentQuakesInRadius: "Tanlangan hudud radiusi ichida so'nggi zilzilalar qayd etilmadi.",
    magnitudeLabel: 'Magnituda',
    depthLabel: 'Chuqurlik',
    distanceLabel: 'Masofa',
    feelsLike: 'His qilinishi',
    wind: 'Shamol',
    windDirection: "Yo'nalishi",
    humidity: 'Namlik',
    precipitation: "Yog'in",
  },
  weather: {
    title: 'Ob-havo monitoringi',
    subtitle: "Faqat belgilangan shahringiz uchun Open-Meteo meteorologik ko'rsatkichlari va 7 kunlik prognoz.",
    searchPlaceholder: "Yangi shahar qo'shish uchun nomini yozing (masalan, Farg'ona, Qarshi, Urganch)...",
    searchingCities: 'Shaharlar qidirilmoqda...',
    noCitiesFound: "Mos shahar topilmadi. Boshqa nom bilan urinib ko'ring.",
    popularCities: "O'zbekiston shaharlari",
    currentConditions: 'Hozirgi sharoit',
    temperature: 'Harorat',
    feelsLike: 'His qilinadigan harorat',
    windSpeed: 'Shamol tezligi',
    windGusts: 'Shamol kuchayishi',
    windCompass: 'Shamol vektori',
    precipitation: "Yog'ingarchilik",
    humidity: 'Nisbiy namlik',
    pressure: 'Atmosfera bosimi',
    cloudCover: 'Bulutlilik',
    forecastRiskTitle: 'Prognoz asosidagi xavf tahlili',
    forecastVsOfficialTitle: 'Prognoz va rasmiy ogohlantirish farqi',
    forecastVsOfficialBody:
      "Quyidagi xavf ko'rsatkichlari faqat belgilangan hududingizning Open-Meteo prognozidan hisoblanadi. Rasmiy evakuatsiya yoki ogohlantirishlar uchun mahalliy FVV va O'zgidromet xabarlariga tayaning.",
    noForecastWarnings: "Belgilangan hududda hozirgi prognoz bo'yicha xavfli ob-havo ko'rsatkichlari yo'q.",
    hourlyForecast: 'Yaqin soatlar dinamikasi',
    dailyForecast: '7 kunlik prognoz jadvali',
    precipProb: "Yog'in ehtimoli",
    eventFinderTitle: 'Kerakli ob-havo hodisasini qidirish (7 kunlik prognoz)',
    eventFinderSubtitle: "Belgilangan hududda qachon yomg'ir, qor, kuchli shamol yoki ochiq osmon bo'lishini aniq soatlarigacha ko'ring.",
    eventSearchPlaceholder: "Qidiring: qachon yomg'ir yog'adi, qor, shamol, quyosh, sovuq...",
    eventNotMatched: "So'rov bo'yicha hodisa tanlanmadi. Quyidagi tugmalardan birini bosing yoki «yomg'ir», «qor», «shamol», «quyosh» deb yozing.",
    eventNoWindows7d: "Open-Meteo ning yaqin 7 kunlik prognozida belgilangan hududingizda bu hodisa kutilmayapti.",
    eventDurationHours: 'soat davomida',
    eventTypes: {
      rain: "Yomg'ir",
      snow: 'Qor',
      wind: 'Kuchli shamol',
      clear: 'Ochiq quyoshli havo',
      storm: 'Momaqaldiroq',
      frost: 'Sovuq (≤ 0°C)',
      heat: 'Issiq (≥ 32°C)',
    },
  },
  earthquakes: {
    title: 'Hududiy zilzila monitoringi',
    subtitle: "Faqat siz belgilagan hudud radiusi ichidagi USGS tasdiqlangan seysmik hodisalar.",
    window7d: 'So‘nggi 7 kun',
    window30d: 'So‘nggi 30 kun',
    window90d: 'So‘nggi 90 kun',
    minMagAll: 'M 1.5+ barchasi',
    minMag25: 'M 2.5+',
    minMag40: 'M 4.0+',
    mapTitle: 'Belgilangan hudud xaritasi',
    listTitle: 'Hududdagi seysmik hodisalar',
    totalEvents: 'Hududdagi hodisalar',
    maxMagnitude: 'Eng yuqori magnituda',
    nearestEvent: 'Eng yaqin masofa',
    monitoringRadius: 'Kuzatuv radiusi',
    magnitude: 'Magnituda',
    location: 'Hudud',
    dateTime: 'Sana va vaqt',
    depth: 'Chuqurlik',
    distance: 'Masofa',
    usgsLink: 'USGS',
    noMatchingQuakes: "Tanlangan hudud va vaqt oralig'ida seysmik hodisalar qayd etilmadi.",
    cannotPredictNote:
      "Ilmiy eslatma: Zilzilalarni oldindan bashorat qilib bo'lmaydi. Bu bo'lim faqat belgilangan hududingiz radiusida USGS tomonidan qayd etilgan haqiqiy silkinishlarni ko'rsatadi.",
    tsunamiFlag: 'Sunami belgisi',
  },
  assistant: {
    title: 'AI Xavfsizlik yordamchisi',
    subtitle:
      "Favqulodda vaziyatni tasvirlab bering — SafeWorld AI darhol qisqa, amaliy va hayotni saqlashga qaratilgan ko'rsatmalar beradi.",
    disclaimerTitle: 'Muhim eslatma',
    disclaimerBody:
      "AI yordamchi rasmiy favqulodda ogohlantirish chiqarmaydi va zilzilalarni bashorat qilmaydi. Bevosita hayotiy xavf holatida darhol 112, 101, 103 yoki 1050 raqamlariga qo'ng'iroq qiling.",
    inputPlaceholder: 'Vaziyatni yozing (masalan: Xonada zilzila boshlandi, nima qilishim kerak?)...',
    send: 'Yuborish',
    thinking: 'Xavfsizlik tavsiyasi tayyorlanmoqda...',
    clearChat: 'Suhbatni tozalash',
    includeContextLabel: 'Belgilangan shahar ob-havo va seysmik kontekstini qo‘shish',
    quickPromptsTitle: 'Tezkor vaziyatlar',
    quickPrompts: [
      "Ko'p qavatli uyda zilzila boshlandi, darhol nima qilay?",
      "Kuchli yomg'ir va sel xavfida qanday harakat qilish kerak?",
      "Xonadonda yong'in chiqsa, tutundan qanday saqlanish kerak?",
      "Kuchli shamol va bo'ron vaqtida ko'chada qolib ketsam nima qilay?",
      "Jazirama issiqda quyosh urishidan qanday himoyalanaman?",
    ],
    welcomeMessage:
      "Assalomu alaykum. Men SafeWorld AI xavfsizlik yordamchisiman. Zilzila, toshqin, yong'in, kuchli shamol yoki ekstremal ob-havo sharoitida qanday harakat qilish bo'yicha savolingizni yozing.",
    errorMissingKey: "Serverda Gemini API kaliti sozlanmagan. Iltimos, Secrets bo'limida GEMINI_API_KEY ni tekshiring.",
    errorGeneric: "AI xizmati bilan bog'lanishda xatolik yuz berdi. Qayta urinib ko'ring.",
  },
  guides: {
    title: "Favqulodda vaziyat qo'llanmalari",
    subtitle: "Har bir ofat turidan oldin, ofat vaqtida va undan keyin bajarilishi zarur bo'lgan hayotiy qoidalar.",
    beforeTitle: 'Vaziyatdan oldin (Tayyorgarlik)',
    duringTitle: 'Vaziyat vaqtida (Harakat)',
    afterTitle: 'Vaziyatdan keyin (Tiklanish)',
    warningsTitle: 'Muhim xavfsizlik ogohlantirishlari',
    emergencyContactsTitle: "Shoshilinch yordam xizmatlari",
    emergencyContactsNote: "Hayotga xavf tug'ilganda darhol qo'ng'iroq qiling.",
    checklistProgress: 'Tayyorgarlik tekshiruvi',
  },
  notifications: {
    title: 'Bildirishnomalar markazi',
    subtitle: "Faqat belgilangan hududingiz bo'yicha Open-Meteo va USGS xabarlari hamda o'quv namunalari.",
    filterAll: 'Barchasi',
    filterReal: "Hududiy ma'lumotlar",
    filterDemo: 'Namuna (Demo)',
    demoBannerTitle: "Ma'lumot shaffofligi haqida",
    demoBannerBody:
      "SafeWorld AI soxta favqulodda ogohlantirishlar yaratmaydi. Haqiqiy xabarlar faqat belgilangan hududingiz uchun Open-Meteo va USGS manbalaridan olinadi; namuna xabarlar esa alohida «Namuna (Demo)» yorlig'i bilan ajratilgan.",
    emptyState: "Belgilangan hududingiz uchun tanlangan filtrda bildirishnomalar yo'q.",
    realWeatherSource: 'Open-Meteo prognozi',
    realSeismicSource: 'USGS hududiy oqim',
    demoSource: 'Namuna (Demo)',
  },
  settings: {
    title: 'Sozlamalar',
    subtitle: "Belgilangan joylashuvlar, kuzatuv radiusi, til va ko'rinish parametrlarini boshqarish.",
    languageSection: 'Interfeys tili',
    languageDesc: "Ilova matnlari va AI javoblari tilini tanlang.",
    appearanceSection: "Ko'rinish rejimi",
    appearanceDesc: "Kunduzgi oq yoki tungi to'q ko'k mavzuni tanlang.",
    lightMode: 'Yorug‘ rejim',
    darkMode: 'Tungi rejim',
    locationSection: 'Belgilangan joylashuvlar',
    locationDesc: "Platforma faqat siz belgilagan shahar va uning radiusi bo'yicha ma'lumotlarni ko'rsatadi.",
    currentSelectedLocation: 'Faol belgilangan hudud',
    savedLocationsTitle: "Saqlangan joylashuvlar ro'yxati",
    manualCityTitle: "O'zbekiston shaharlaridan qo'shish",
    notificationsSection: 'Bildirishnoma sozlamalari',
    notificationsDesc: "Qaysi turdagi xabarnomalar ko'rsatilishini boshqaring.",
    toggleWeatherAdvisories: "Ob-havo xavf tavsiyalarini ko'rsatish",
    toggleSeismicAlerts: "Belgilangan hududdagi zilzila xabarlarini ko'rsatish",
    toggleDemoNotifications: "Namuna (Demo) bildirishnomalarni ko'rsatish",
    seismicRadiusLabel: 'Zilzila kuzatuv radiusi',
  },
};

const ru: Translations = {
  appName: 'SafeWorld AI',
  appTagline: 'Региональный центр безопасности и мониторинга рисков',
  nav: {
    dashboard: 'Центр обзора',
    weather: 'Погода',
    earthquakes: 'Землетрясения',
    assistant: 'AI Помощник',
    guides: 'Инструкции',
    notifications: 'Уведомления',
    settings: 'Настройки',
  },
  common: {
    loading: 'Загрузка данных...',
    refresh: 'Обновить',
    retry: 'Повторить',
    search: 'Поиск',
    selectCity: 'Управление локациями',
    addLocation: 'Добавить локацию',
    designatedLocations: 'Выбранные локации',
    designatedOnlyNotice: 'Все данные о погоде, землетрясениях и рисках отображаются строго для выбранной вами локации.',
    useMyLocation: 'Определить мой регион',
    locationPrivacyNote: 'Точные координаты не публикуются и хранятся только локально в вашем браузере.',
    apiUnavailable: 'Не удалось получить данные из внешнего источника. Повторите попытку позже.',
    noData: 'Нет данных',
    openOriginalSource: 'Источник USGS',
    source: 'Источник',
    updatedAt: 'Обновлено',
    km: 'км',
    kmh: 'км/ч',
    mm: 'мм',
    hpa: 'гПа',
    emergencyBannerTitle: 'Экстренные службы',
    emergencyNumbersShort: '112 Единый · 101 Пожарная · 103 Скорая · 1050 МЧС',
    viewAll: 'Смотреть все',
    askAi: 'Спросить AI',
    demoLabel: 'Демо-пример',
    forecastOnlyBadge: 'Анализ прогноза погоды',
    officialWarningDistinction:
      'Показатели основаны на метеорологическом прогнозе Open-Meteo и не являются официальным государственным предупреждением.',
    preciseLocationHidden: 'Точные GPS-координаты скрыты для приватности',
    gpsPermissionDenied: 'Доступ к геолокации отклонён. Добавьте город вручную.',
    gpsNotSupported: 'Ваш браузер не поддерживает геолокацию.',
    gpsRequesting: 'Определение региона...',
    regionDetected: 'Регион определён',
    remove: 'Удалить',
    active: 'Активна',
  },
  dashboard: {
    welcomeTitle: 'Безопасность выбранного региона',
    welcomeSubtitle:
      'Актуальная погода Open-Meteo, сейсмический мониторинг USGS в заданном радиусе и инструкции безопасности строго для вашей локации.',
    designatedScopeBadge: 'Режим выбранной локации',
    currentWeatherTitle: 'Текущая погода',
    hourlyCurveTitle: 'Динамика температуры на 12 ч',
    weatherRiskTitle: 'Индикаторы погодных рисков',
    recentEarthquakesTitle: 'Землетрясения в радиусе локации',
    notificationsTitle: 'Региональные уведомления',
    quickGuidesTitle: 'Быстрые инструкции',
    riskLow: 'Низкий риск',
    riskModerate: 'Умеренный риск',
    riskHigh: 'Высокий риск',
    noRecentQuakesInRadius: 'В заданном радиусе вокруг выбранной локации землетрясений не зафиксировано.',
    magnitudeLabel: 'Магнитуда',
    depthLabel: 'Глубина',
    distanceLabel: 'Дистанция',
    feelsLike: 'Ощущается',
    wind: 'Ветер',
    windDirection: 'Направление',
    humidity: 'Влажность',
    precipitation: 'Осадки',
  },
  weather: {
    title: 'Мониторинг погоды',
    subtitle: 'Метеорологические данные Open-Meteo и прогноз на 7 дней для выбранной локации.',
    searchPlaceholder: 'Введите название города для добавления (например, Фергана, Карши)...',
    searchingCities: 'Поиск городов...',
    noCitiesFound: 'Подходящий город не найден.',
    popularCities: 'Города Узбекистана',
    currentConditions: 'Текущие условия',
    temperature: 'Температура',
    feelsLike: 'Ощущается как',
    windSpeed: 'Скорость ветра',
    windGusts: 'Порывы ветра',
    windCompass: 'Вектор ветра',
    precipitation: 'Осадки',
    humidity: 'Влажность',
    pressure: 'Давление',
    cloudCover: 'Облачность',
    forecastRiskTitle: 'Оценка рисков по прогнозу',
    forecastVsOfficialTitle: 'Отличие прогноза от официальных предупреждений',
    forecastVsOfficialBody:
      'Индикаторы рассчитываются исключительно по прогнозу Open-Meteo для вашей локации. Для официальных оповещений обращайтесь к МЧС.',
    noForecastWarnings: 'В прогнозе для выбранной локации опасных метеоявлений не выявлено.',
    hourlyForecast: 'Почасовой прогноз',
    dailyForecast: 'Прогноз на 7 дней',
    precipProb: 'Вероятность осадков',
    eventFinderTitle: 'Поиск погодного явления (прогноз на 7 дней)',
    eventFinderSubtitle: 'Узнайте точные дни и часы дождя, снега, сильного ветра или ясной погоды в выбранной локации.',
    eventSearchPlaceholder: 'Поиск: когда пойдёт дождь, снег, ветер, солнце, мороз...',
    eventNotMatched: 'Явление не распознано. Выберите категорию ниже или введите: дождь, снег, ветер, солнце.',
    eventNoWindows7d: 'По прогнозу Open-Meteo на ближайшие 7 дней это явление в вашей локации не ожидается.',
    eventDurationHours: 'ч подряд',
    eventTypes: {
      rain: 'Дождь',
      snow: 'Снег',
      wind: 'Сильный ветер',
      clear: 'Ясная погода',
      storm: 'Гроза',
      frost: 'Мороз (≤ 0°C)',
      heat: 'Жара (≥ 32°C)',
    },
  },
  earthquakes: {
    title: 'Региональный мониторинг землетрясений',
    subtitle: 'Подтверждённые события USGS строго в заданном радиусе вокруг выбранной локации.',
    window7d: '7 дней',
    window30d: '30 дней',
    window90d: '90 дней',
    minMagAll: 'M 1.5+ все',
    minMag25: 'M 2.5+',
    minMag40: 'M 4.0+',
    mapTitle: 'Карта выбранного региона',
    listTitle: 'Сейсмические события в радиусе',
    totalEvents: 'Событий в радиусе',
    maxMagnitude: 'Макс. магнитуда',
    nearestEvent: 'Ближайшее событие',
    monitoringRadius: 'Радиус контроля',
    magnitude: 'Магнитуда',
    location: 'Местоположение',
    dateTime: 'Дата и время',
    depth: 'Глубина',
    distance: 'Дистанция',
    usgsLink: 'USGS',
    noMatchingQuakes: 'За выбранный период в радиусе локации землетрясений не зафиксировано.',
    cannotPredictNote:
      'Научное примечание: Землетрясения невозможно предсказать заранее. Показаны только события, зафиксированные USGS в радиусе вашей локации.',
    tsunamiFlag: 'Риск цунами',
  },
  assistant: {
    title: 'AI Помощник по безопасности',
    subtitle: 'Опишите ситуацию — получите краткие и практические инструкции для защиты жизни.',
    disclaimerTitle: 'Важное предупреждение',
    disclaimerBody:
      'AI помощник не выпускает официальные тревоги и не предсказывает землетрясения. При прямой угрозе звоните 112, 101, 103 или 1050.',
    inputPlaceholder: 'Опишите ситуацию (например: Началось землетрясение в квартире, что делать?)...',
    send: 'Отправить',
    thinking: 'Подготовка инструкций безопасности...',
    clearChat: 'Очистить чат',
    includeContextLabel: 'Добавить контекст выбранной локации',
    quickPromptsTitle: 'Быстрые сценарии',
    quickPrompts: [
      'Началось землетрясение в многоэтажном доме, что делать прямо сейчас?',
      'Как действовать при внезапном наводнении и селе?',
      'В помещении начался пожар и сильный дым — мои первые шаги?',
      'Сильный ураганный ветер застал на улице, где укрыться?',
      'Как защититься от теплового удара при экстремальной жаре?',
    ],
    welcomeMessage:
      'Здравствуйте. Я AI-помощник SafeWorld AI. Задайте вопрос о действиях при землетрясении, наводнении, пожаре, шторме или экстремальной погоде.',
    errorMissingKey: 'Ключ Gemini API не настроен на сервере.',
    errorGeneric: 'Ошибка обращения к AI-сервису. Попробуйте позже.',
  },
  guides: {
    title: 'Руководства по ЧС',
    subtitle: 'Чёткие пошаговые правила: до, во время и после чрезвычайной ситуации.',
    beforeTitle: 'До чрезвычайной ситуации',
    duringTitle: 'Во время чрезвычайной ситуации',
    afterTitle: 'После чрезвычайной ситуации',
    warningsTitle: 'Важные предупреждения',
    emergencyContactsTitle: 'Экстренные номера',
    emergencyContactsNote: 'При угрозе жизни обращайтесь немедленно.',
    checklistProgress: 'Чек-лист готовности',
  },
  notifications: {
    title: 'Центр уведомлений',
    subtitle: 'Уведомления строго по выбранной локации из Open-Meteo / USGS и демонстрационные примеры.',
    filterAll: 'Все',
    filterReal: 'Данные локации',
    filterDemo: 'Демо-примеры',
    demoBannerTitle: 'Прозрачность источников',
    demoBannerBody:
      'SafeWorld AI не генерирует вымышленные экстренные оповещения. Реальные уведомления формируются только для выбранной локации по данным Open-Meteo и USGS.',
    emptyState: 'Для выбранной локации уведомлений нет.',
    realWeatherSource: 'Прогноз Open-Meteo',
    realSeismicSource: 'Региональная лента USGS',
    demoSource: 'Демо-пример',
  },
  settings: {
    title: 'Настройки',
    subtitle: 'Управление выбранными локациями, радиусом мониторинга, языком и темой.',
    languageSection: 'Язык интерфейса',
    languageDesc: 'Выберите язык приложения и ответов AI-помощника.',
    appearanceSection: 'Оформление',
    appearanceDesc: 'Переключение между светлой и тёмно-синей темой.',
    lightMode: 'Светлая тема',
    darkMode: 'Тёмная тема',
    locationSection: 'Выбранные локации',
    locationDesc: 'Платформа отображает данные исключительно для выбранного города и его радиуса.',
    currentSelectedLocation: 'Активная локация',
    savedLocationsTitle: 'Сохранённые локации',
    manualCityTitle: 'Добавить город Узбекистана',
    notificationsSection: 'Параметры уведомлений',
    notificationsDesc: 'Управление отображаемыми категориями уведомлений.',
    toggleWeatherAdvisories: 'Показывать погодные предупреждения по прогнозу',
    toggleSeismicAlerts: 'Показывать уведомления о землетрясениях в радиусе',
    toggleDemoNotifications: 'Показывать демонстрационные (Demo) уведомления',
    seismicRadiusLabel: 'Радиус сейсмического мониторинга',
  },
};

const en: Translations = {
  appName: 'SafeWorld AI',
  appTagline: 'Regional public safety & hazard monitoring center',
  nav: {
    dashboard: 'Command Center',
    weather: 'Weather',
    earthquakes: 'Earthquakes',
    assistant: 'AI Assistant',
    guides: 'Safety Guides',
    notifications: 'Notifications',
    settings: 'Settings',
  },
  common: {
    loading: 'Loading data...',
    refresh: 'Refresh',
    retry: 'Retry',
    search: 'Search',
    selectCity: 'Manage locations',
    addLocation: 'Add location',
    designatedLocations: 'Designated locations',
    designatedOnlyNotice: 'All weather, seismic, and risk telemetry is scoped strictly to your designated location.',
    useMyLocation: 'Detect my region',
    locationPrivacyNote: 'Precise coordinates are never shared publicly and remain stored locally on your device.',
    apiUnavailable: 'Unable to retrieve data from the external feed right now. Please try again shortly.',
    noData: 'No data available',
    openOriginalSource: 'USGS source',
    source: 'Source',
    updatedAt: 'Updated',
    km: 'km',
    kmh: 'km/h',
    mm: 'mm',
    hpa: 'hPa',
    emergencyBannerTitle: 'Emergency services',
    emergencyNumbersShort: '112 Universal · 101 Fire · 103 Medical · 1050 Rescue',
    viewAll: 'View all',
    askAi: 'Ask AI',
    demoLabel: 'Demo Sample',
    forecastOnlyBadge: 'Forecast-based analysis',
    officialWarningDistinction:
      'Indicators are derived from Open-Meteo forecast data and are not official government emergency alerts.',
    preciseLocationHidden: 'Exact GPS coordinates masked for privacy',
    gpsPermissionDenied: 'Location permission denied. You can add a city manually.',
    gpsNotSupported: 'Geolocation is not supported by your browser.',
    gpsRequesting: 'Detecting region...',
    regionDetected: 'Region detected',
    remove: 'Remove',
    active: 'Active',
  },
  dashboard: {
    welcomeTitle: 'Regional Safety Posture',
    welcomeSubtitle:
      'Live Open-Meteo weather telemetry, radius-scoped USGS seismic tracking, and practical emergency guidance exclusively for your designated location.',
    designatedScopeBadge: 'Designated-location scope',
    currentWeatherTitle: 'Current weather',
    hourlyCurveTitle: '12-hour temperature curve',
    weatherRiskTitle: 'Weather risk indicators',
    recentEarthquakesTitle: 'Earthquakes near location',
    notificationsTitle: 'Regional notifications',
    quickGuidesTitle: 'Quick emergency guides',
    riskLow: 'Low risk',
    riskModerate: 'Moderate risk',
    riskHigh: 'High risk',
    noRecentQuakesInRadius: 'No seismic events recorded within your designated monitoring radius.',
    magnitudeLabel: 'Magnitude',
    depthLabel: 'Depth',
    distanceLabel: 'Distance',
    feelsLike: 'Feels like',
    wind: 'Wind',
    windDirection: 'Direction',
    humidity: 'Humidity',
    precipitation: 'Precipitation',
  },
  weather: {
    title: 'Weather Monitoring',
    subtitle: 'Live Open-Meteo telemetry and 7-day forecast for your designated location.',
    searchPlaceholder: 'Search a city to add (e.g., Fergana, Karshi, Nukus)...',
    searchingCities: 'Searching cities...',
    noCitiesFound: 'No matching cities found.',
    popularCities: 'Uzbekistan cities',
    currentConditions: 'Current conditions',
    temperature: 'Temperature',
    feelsLike: 'Feels like',
    windSpeed: 'Wind speed',
    windGusts: 'Wind gusts',
    windCompass: 'Wind vector',
    precipitation: 'Precipitation',
    humidity: 'Humidity',
    pressure: 'Pressure',
    cloudCover: 'Cloud cover',
    forecastRiskTitle: 'Forecast risk analysis',
    forecastVsOfficialTitle: 'Forecast vs. Official Warnings',
    forecastVsOfficialBody:
      'Risk indicators below are calculated solely from Open-Meteo readings for your designated location. Always verify official civil defense warnings with local authorities.',
    noForecastWarnings: 'No severe weather thresholds exceeded for your designated location.',
    hourlyForecast: 'Hourly progression',
    dailyForecast: '7-day forecast table',
    precipProb: 'Precip. chance',
    eventFinderTitle: 'Weather Event Finder (7-day hourly forecast)',
    eventFinderSubtitle: 'Search exact dates and hours when rain, snow, strong winds, or clear skies are forecasted for your location.',
    eventSearchPlaceholder: 'Search: when will it rain, snow, strong wind, sunny, frost...',
    eventNotMatched: 'Query not matched. Select a condition below or type rain, snow, wind, or clear.',
    eventNoWindows7d: 'This weather event is not forecasted in your designated location over the next 7 days.',
    eventDurationHours: 'hours',
    eventTypes: {
      rain: 'Rain',
      snow: 'Snow',
      wind: 'Strong wind',
      clear: 'Clear sky',
      storm: 'Thunderstorm',
      frost: 'Frost (≤ 0°C)',
      heat: 'Heat (≥ 32°C)',
    },
  },
  earthquakes: {
    title: 'Regional Earthquake Monitoring',
    subtitle: 'Verified USGS seismic events strictly within your designated monitoring radius.',
    window7d: 'Past 7 days',
    window30d: 'Past 30 days',
    window90d: 'Past 90 days',
    minMagAll: 'M 1.5+ all',
    minMag25: 'M 2.5+',
    minMag40: 'M 4.0+',
    mapTitle: 'Designated region map',
    listTitle: 'Recorded events in radius',
    totalEvents: 'Events in radius',
    maxMagnitude: 'Peak magnitude',
    nearestEvent: 'Nearest distance',
    monitoringRadius: 'Monitoring radius',
    magnitude: 'Magnitude',
    location: 'Location',
    dateTime: 'Date & time',
    depth: 'Depth',
    distance: 'Distance',
    usgsLink: 'USGS',
    noMatchingQuakes: 'No earthquakes recorded in your designated radius for this timeframe.',
    cannotPredictNote:
      'Scientific note: Earthquakes cannot be predicted in advance. Only verified USGS seismic events within your designated radius are displayed.',
    tsunamiFlag: 'Tsunami flag',
  },
  assistant: {
    title: 'AI Safety Assistant',
    subtitle: 'Describe an emergency situation to receive clear, immediate, life-safety instructions.',
    disclaimerTitle: 'Important notice',
    disclaimerBody:
      'The AI assistant does not issue official alerts and cannot predict earthquakes. In immediate danger, call local emergency services (112 / 911 / 101 / 103 / 1050).',
    inputPlaceholder: 'Describe your situation (e.g., Earthquake shaking indoors, what should I do?)...',
    send: 'Send',
    thinking: 'Preparing safety instructions...',
    clearChat: 'Clear chat',
    includeContextLabel: 'Include designated location weather & seismic context',
    quickPromptsTitle: 'Quick scenarios',
    quickPrompts: [
      'An earthquake just started inside an apartment building. What should I do right now?',
      'Essential safety steps during flash flooding',
      'There is smoke and fire indoors — how do I evacuate safely?',
      'Caught outdoors during a severe windstorm — what should I do?',
      'How to prevent heatstroke during extreme heatwaves?',
    ],
    welcomeMessage:
      'Hello. I am the SafeWorld AI Safety Assistant. Ask about immediate steps for earthquakes, floods, fires, severe storms, or extreme temperatures.',
    errorMissingKey: 'Gemini API key is not configured on the server.',
    errorGeneric: 'Could not reach the AI service. Please try again.',
  },
  guides: {
    title: 'Emergency Safety Guides',
    subtitle: 'Actionable steps before, during, and after major natural and environmental hazards.',
    beforeTitle: 'Before an emergency',
    duringTitle: 'During an emergency',
    afterTitle: 'After an emergency',
    warningsTitle: 'Critical safety warnings',
    emergencyContactsTitle: 'Emergency response contacts',
    emergencyContactsNote: 'Call immediately if life or property is at risk.',
    checklistProgress: 'Preparedness checklist',
  },
  notifications: {
    title: 'Notification Center',
    subtitle: 'Advisories strictly for your designated location from Open-Meteo & USGS plus labeled demo samples.',
    filterAll: 'All',
    filterReal: 'Regional Feeds',
    filterDemo: 'Demo Samples',
    demoBannerTitle: 'Alert transparency',
    demoBannerBody:
      'SafeWorld AI never fabricates real-world emergency alerts. Live items reflect Open-Meteo and USGS data for your designated location only.',
    emptyState: 'No notifications match your designated location and filter.',
    realWeatherSource: 'Open-Meteo forecast',
    realSeismicSource: 'USGS regional feed',
    demoSource: 'Demo Sample',
  },
  settings: {
    title: 'Settings',
    subtitle: 'Manage designated locations, monitoring radius, language, and theme preferences.',
    languageSection: 'Language',
    languageDesc: 'Choose the display language for the platform and AI Safety Assistant.',
    appearanceSection: 'Appearance',
    appearanceDesc: 'Switch between crisp white light mode and dark navy mode.',
    lightMode: 'Light mode',
    darkMode: 'Dark mode',
    locationSection: 'Designated locations',
    locationDesc: 'All platform telemetry is filtered strictly to your designated city and radius.',
    currentSelectedLocation: 'Active designated location',
    savedLocationsTitle: 'Saved locations',
    manualCityTitle: 'Add Uzbekistan city',
    notificationsSection: 'Notification preferences',
    notificationsDesc: 'Control which advisory categories appear in your notification center.',
    toggleWeatherAdvisories: 'Show forecast-based weather advisories',
    toggleSeismicAlerts: 'Show USGS earthquake alerts inside radius',
    toggleDemoNotifications: 'Show demo sample notifications',
    seismicRadiusLabel: 'Seismic monitoring radius',
  },
};

export const translationsByLang: Record<Language, Translations> = {uz, ru, en};

export function decodeWeatherCode(
  code: number,
  lang: Language,
): {label: string; category: 'clear' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm'} {
  const dict: Record<Language, Record<string, string>> = {
    uz: {
      clear: 'Ochiq osmon',
      partlyCloudy: 'Qisman bulutli',
      overcast: 'Bulutli',
      fog: 'Tuman',
      drizzle: 'Mayda yomg‘ir',
      rain: 'Yomg‘ir',
      heavyRain: 'Kuchli yomg‘ir',
      freezingRain: 'Muzlagan yomg‘ir',
      snow: 'Qor',
      heavySnow: 'Kuchli qor',
      showers: 'Jala yomg‘ir',
      storm: 'Momaqaldiroq',
      hailStorm: 'Do‘lli momaqaldiroq',
    },
    ru: {
      clear: 'Ясно',
      partlyCloudy: 'Переменная облачность',
      overcast: 'Пасмурно',
      fog: 'Туман',
      drizzle: 'Морось',
      rain: 'Дождь',
      heavyRain: 'Сильный дождь',
      freezingRain: 'Ледяной дождь',
      snow: 'Снег',
      heavySnow: 'Сильный снег',
      showers: 'Ливень',
      storm: 'Гроза',
      hailStorm: 'Гроза с градом',
    },
    en: {
      clear: 'Clear sky',
      partlyCloudy: 'Partly cloudy',
      overcast: 'Overcast',
      fog: 'Fog',
      drizzle: 'Drizzle',
      rain: 'Rain',
      heavyRain: 'Heavy rain',
      freezingRain: 'Freezing rain',
      snow: 'Snow',
      heavySnow: 'Heavy snow',
      showers: 'Rain showers',
      storm: 'Thunderstorm',
      hailStorm: 'Thunderstorm with hail',
    },
  };

  const t = dict[lang];
  if (code === 0) return {label: t.clear, category: 'clear'};
  if (code >= 1 && code <= 2) return {label: t.partlyCloudy, category: 'cloudy'};
  if (code === 3) return {label: t.overcast, category: 'cloudy'};
  if (code === 45 || code === 48) return {label: t.fog, category: 'fog'};
  if (code >= 51 && code <= 55) return {label: t.drizzle, category: 'rain'};
  if (code === 56 || code === 57 || code === 66 || code === 67) return {label: t.freezingRain, category: 'rain'};
  if (code === 61 || code === 63) return {label: t.rain, category: 'rain'};
  if (code === 65 || code === 82) return {label: t.heavyRain, category: 'rain'};
  if (code >= 71 && code <= 73) return {label: t.snow, category: 'snow'};
  if (code === 75 || code === 77 || code === 85 || code === 86) return {label: t.heavySnow, category: 'snow'};
  if (code >= 80 && code <= 81) return {label: t.showers, category: 'rain'};
  if (code === 95) return {label: t.storm, category: 'storm'};
  if (code === 96 || code === 99) return {label: t.hailStorm, category: 'storm'};
  return {label: t.partlyCloudy, category: 'cloudy'};
}
