export type Locale = 'kk' | 'ru' | 'en';
export type Page = 'home' | 'about' | 'projects' | 'contact';

export type Project = {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  technologies: string[];
};

export const locales: Locale[] = ['kk', 'ru', 'en'];

export const profile = {
  name: 'Khudaibergen Yerassyl',
  role: 'Backend Developer | AI & LLM Engineering',
  location: 'Almaty, Kazakhstan',
  university: 'KBTU University',
};

export const translations = {
  kk: {
    languageName: 'Қазақша',
    languageShort: 'ҚЗ',
    nav: { home: 'Басты бет', about: 'Мен туралы', projects: 'Жобалар', contact: 'Байланыс' },
    menu: 'Мәзір',
    closeMenu: 'Мәзірді жабу',
    eyebrow: 'Backend developer · AI & LLM engineering',
    heroTitle: 'Сенімді жүйелерді ойлап, құрастырамын.',
    heroText: 'Python және FastAPI негізінде масштабталатын backend архитектураларын жасап, заманауи өнімдерге AI мүмкіндіктерін қосамын.',
    viewProjects: 'Жобаларды көру',
    contactMe: 'Байланысу',
    currentFocus: 'Қазіргі фокус',
    focusTitle: 'Backend-тен AI жүйелеріне дейін',
    focusText: 'Өнімге пайдалы, түсінікті және жоғары жүктемеге дайын инженерлік шешімдер.',
    focusItems: [
      { label: 'Backend', value: 'Python · FastAPI · Go' },
      { label: 'AI & LLM', value: 'RAG · pipelines · local LLM' },
      { label: 'Infrastructure', value: 'Docker · Redis · Celery' },
    ],
    featured: 'Таңдаулы жобалар',
    allProjects: 'Барлық жобалар',
    featuredText: 'Backend, AI және өнімдік платформаларға арналған таңдалған жұмыстар.',
    projectDetails: 'Толығырақ',
    noProjects: 'Мақұлданған жобалар әлі қосылған жоқ.',
    noProjectsText: 'Жоба атаулары, сипаттамалары және технологиялары бекітілгеннен кейін бұл бөлімде пайда болады.',
    noResults: 'Сұранысқа сай жоба табылмады.',
    noResultsText: 'Іздеу сұранысын немесе технология сүзгісін өзгертіп көріңіз.',
    aboutLead: 'Мен күрделі техникалық идеяларды түсінікті, пайдалы және тұрақты цифрлық өнімдерге айналдыруға қызығамын.',
    about: {
      education: 'Білім',
      educationText: 'KBTU University, Computer Science мамандығының 3-курс студенті. Ағылшын тілі деңгейі: B2.',
      skills: 'Техникалық бағыттар',
      interests: 'Қызығушылықтар',
      goals: 'Болашақ мақсаттар',
      goalsText: 'Жоғары өнімді backend жүйелерін құруды жалғастырып, AI мүмкіндіктерін сенімді әрі жауапты түрде өнімдерге біріктіру.',
      interestsList: ['Кітап оқу', 'Манга оқу', 'Баскетбол', 'Сериалдар мен кино'],
    },
    contactLead: 'Кәсіби байланыс үшін төмендегі платформалардың бірін таңдаңыз.',
    professionalLinks: 'Кәсіби сілтемелер',
    privacyTitle: 'Құпиялылық туралы',
    privacyText: 'Бұл сайт статикалық түрде жұмыс істейді. Ол жеке деректерді, аналитиканы немесе бақылау құралдарын жинамайды. Сілтемелер сізді LinkedIn және GitHub платформаларына апарады.',
    footerNote: 'Backend · AI · Systems',
    filterLabel: 'Жобаларды сүзу',
    searchLabel: 'Атауы бойынша іздеу',
    searchPlaceholder: 'Мысалы: AI немесе API',
    technologyLabel: 'Технология',
    allTechnologies: 'Барлығы',
    resetFilters: 'Сүзгілерді тазалау',
    results: 'жоба көрсетілді',
    resultPlural: 'жоба көрсетілді',
    pendingReview: 'Аударма автор тексеруін күтуде',
    openProfile: 'Профильді ашу',
    backToTop: 'Жоғарыға оралу',
  },
  ru: {
    languageName: 'Русский',
    languageShort: 'RU',
    nav: { home: 'Главная', about: 'Обо мне', projects: 'Проекты', contact: 'Контакты' },
    menu: 'Меню',
    closeMenu: 'Закрыть меню',
    eyebrow: 'Backend developer · AI & LLM engineering',
    heroTitle: 'Проектирую и строю надёжные системы.',
    heroText: 'Разрабатываю масштабируемые backend-архитектуры на Python и FastAPI и интегрирую AI-возможности в современные продукты.',
    viewProjects: 'Смотреть проекты',
    contactMe: 'Связаться',
    currentFocus: 'Текущий фокус',
    focusTitle: 'От backend до AI-систем',
    focusText: 'Инженерные решения, которые приносят пользу продукту, остаются понятными и готовы к росту нагрузки.',
    focusItems: [
      { label: 'Backend', value: 'Python · FastAPI · Go' },
      { label: 'AI & LLM', value: 'RAG · pipelines · local LLM' },
      { label: 'Infrastructure', value: 'Docker · Redis · Celery' },
    ],
    featured: 'Избранные проекты',
    allProjects: 'Все проекты',
    featuredText: 'Избранные работы в области backend, AI и продуктовых платформ.',
    projectDetails: 'Подробнее',
    noProjects: 'Одобренные проекты пока не добавлены.',
    noProjectsText: 'Названия, описания и технологии появятся здесь после утверждения материалов.',
    noResults: 'Проекты по запросу не найдены.',
    noResultsText: 'Попробуйте изменить поисковый запрос или выбрать другую технологию.',
    aboutLead: 'Мне интересно превращать сложные технические идеи в понятные, полезные и устойчивые цифровые продукты.',
    about: {
      education: 'Образование',
      educationText: 'KBTU University, 3-й курс Computer Science. Английский язык: B2.',
      skills: 'Технические направления',
      interests: 'Интересы',
      goals: 'Будущие цели',
      goalsText: 'Продолжать создавать высокопроизводительные backend-системы и надёжно интегрировать AI-возможности в продукты.',
      interestsList: ['Чтение книг', 'Манга', 'Баскетбол', 'Сериалы и кино'],
    },
    contactLead: 'Для профессионального общения выберите одну из платформ ниже.',
    professionalLinks: 'Профессиональные ссылки',
    privacyTitle: 'Конфиденциальность',
    privacyText: 'Сайт работает как статическая страница. Он не собирает персональные данные, аналитику или данные для отслеживания. Ссылки ведут на LinkedIn и GitHub.',
    footerNote: 'Backend · AI · Systems',
    filterLabel: 'Фильтр проектов',
    searchLabel: 'Поиск по названию',
    searchPlaceholder: 'Например: AI или API',
    technologyLabel: 'Технология',
    allTechnologies: 'Все',
    resetFilters: 'Сбросить фильтры',
    results: 'проект показан',
    resultPlural: 'проекта показано',
    pendingReview: 'Перевод ожидает проверки автора',
    openProfile: 'Открыть профиль',
    backToTop: 'Вернуться наверх',
  },
  en: {
    languageName: 'English',
    languageShort: 'EN',
    nav: { home: 'Home', about: 'About', projects: 'Projects', contact: 'Contact' },
    menu: 'Menu',
    closeMenu: 'Close menu',
    eyebrow: 'Backend developer · AI & LLM engineering',
    heroTitle: 'I design and build reliable systems.',
    heroText: 'I build scalable backend architectures with Python and FastAPI, then connect modern products to practical AI capabilities.',
    viewProjects: 'View projects',
    contactMe: 'Get in touch',
    currentFocus: 'Current focus',
    focusTitle: 'From backend to AI systems',
    focusText: 'Engineering solutions that are useful to the product, clear to maintain, and ready to grow with demand.',
    focusItems: [
      { label: 'Backend', value: 'Python · FastAPI · Go' },
      { label: 'AI & LLM', value: 'RAG · pipelines · local LLM' },
      { label: 'Infrastructure', value: 'Docker · Redis · Celery' },
    ],
    featured: 'Featured projects',
    allProjects: 'All projects',
    featuredText: 'Selected work across backend, AI, and product platforms.',
    projectDetails: 'Project details',
    noProjects: 'No approved projects have been added yet.',
    noProjectsText: 'Project titles, descriptions and technologies will appear here once the materials are approved.',
    noResults: 'No projects match your search.',
    noResultsText: 'Try changing the search phrase or selecting another technology.',
    aboutLead: 'I enjoy turning complex technical ideas into digital products that are useful, understandable and dependable.',
    about: {
      education: 'Education',
      educationText: 'KBTU University, third-year Computer Science student. English level: B2.',
      skills: 'Technical focus',
      interests: 'Interests',
      goals: 'Future goals',
      goalsText: 'Keep building high-performance backend systems and integrate AI capabilities into products in a reliable, responsible way.',
      interestsList: ['Reading books', 'Manga', 'Basketball', 'Series and cinema'],
    },
    contactLead: 'For professional conversations, choose one of the platforms below.',
    professionalLinks: 'Professional links',
    privacyTitle: 'Privacy statement',
    privacyText: 'This website is delivered as static files. It does not collect personal data, analytics or tracking information. The links below take you to LinkedIn and GitHub.',
    footerNote: 'Backend · AI · Systems',
    filterLabel: 'Filter projects',
    searchLabel: 'Search by title',
    searchPlaceholder: 'For example: AI or API',
    technologyLabel: 'Technology',
    allTechnologies: 'All',
    resetFilters: 'Reset filters',
    results: 'project shown',
    resultPlural: 'projects shown',
    pendingReview: 'Translation pending owner review',
    openProfile: 'Open profile',
    backToTop: 'Back to top',
  },
} as const;

export const projects: Project[] = [
  {
    id: 'online-store-ai',
    title: { kk: 'Онлайн дүкен', ru: 'Онлайн-магазин', en: 'Online store' },
    description: {
      kk: 'FastAPI негізіндегі онлайн дүкен платформасы: фондық өңдеуге Celery және Redis, деректерге PostgreSQL, AI мүмкіндіктеріне RAG қолданылады.',
      ru: 'Платформа онлайн-магазина на FastAPI: Celery и Redis для фоновых задач, PostgreSQL для данных и RAG для AI-возможностей.',
      en: 'An online store platform built with FastAPI, using Celery and Redis for background processing, PostgreSQL for data, and RAG for AI capabilities.',
    },
    technologies: ['FastAPI', 'React', 'Celery', 'Redis', 'PostgreSQL', 'RAG'],
  },
  {
    id: 'shumaq',
    title: { kk: 'Shumaq музыка платформасы', ru: 'Музыкальная платформа Shumaq', en: 'Shumaq music platform' },
    description: {
      kk: 'Angular және Django REST Framework негізінде музыка тыңдауға арналған платформа.',
      ru: 'Платформа для прослушивания музыки на базе Angular и Django REST Framework.',
      en: 'A music listening platform built with Angular and Django REST Framework.',
    },
    technologies: ['Angular', 'Django REST Framework'],
  },
  {
    id: 'ml-movie-platform',
    title: { kk: 'ML фильмдер платформасы', ru: 'Платформа для просмотра фильмов', en: 'ML movie platform' },
    description: {
      kk: 'Кіріктірілген ML модельдері бар фильмдер платформасы. Негізгі архитектурасы FastAPI және React негізінде құрылған.',
      ru: 'Платформа для просмотра фильмов со встроенными ML-моделями. В основе архитектуры — FastAPI и React.',
      en: 'A movie platform with integrated ML models, built around FastAPI and React as its core architecture.',
    },
    technologies: ['FastAPI', 'React', 'ML models'],
  },
];

export const skillGroups = [
  { label: 'Backend', items: ['Python', 'FastAPI', 'Go', 'Django', 'REST APIs'] },
  { label: 'AI & LLM', items: ['Local LLM deployment', 'AI pipelines', 'RAG systems', 'LLM integration'] },
  { label: 'Data', items: ['SQL', 'PostgreSQL', 'Redis'] },
  { label: 'Infrastructure', items: ['Docker', 'Nginx', 'Celery', 'Async processing'] },
];

export function getPageFromPath(pathname: string): Page {
  const segment = pathname.split('/').filter(Boolean)[1];
  if (segment === 'about' || segment === 'projects' || segment === 'contact') return segment;
  return 'home';
}

export function getLocaleFromPath(pathname: string): Locale {
  const candidate = pathname.split('/').filter(Boolean)[0];
  return locales.includes(candidate as Locale) ? (candidate as Locale) : 'en';
}

export function getLocalizedPath(locale: Locale, page: Page): string {
  return page === 'home' ? `/${locale}/` : `/${locale}/${page}/`;
}
