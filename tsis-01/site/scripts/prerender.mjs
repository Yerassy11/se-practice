import { mkdir, readFile, writeFile } from 'node:fs/promises';
const dist = new URL('../dist/', import.meta.url);
const template = await readFile(new URL('index.html', dist), 'utf8');

const locales = {
  kk: {
    lang: 'kk',
    title: 'Khudaibergen Yerassyl — Backend Developer',
    description: 'Khudaibergen Yerassyl — Python, FastAPI және AI & LLM инженериясына бағытталған backend developer.',
    nav: ['Басты бет', 'Мен туралы', 'Жобалар', 'Байланыс'],
    intro: 'Сенімді жүйелерді ойлап, құрастырамын.',
    introText: 'Python және FastAPI негізінде масштабталатын backend архитектураларын жасап, заманауи өнімдерге AI мүмкіндіктерін қосамын.',
    projects: 'Жобалар',
    projectNote: 'Backend, AI және өнімдік платформаларға арналған таңдалған жұмыстар.',
    details: 'Толығырақ',
    projectItems: [
      { id: 'online-store-ai', title: 'Онлайн дүкен', description: 'FastAPI негізіндегі онлайн дүкен платформасы: фондық өңдеуге Celery және Redis, деректерге PostgreSQL, AI мүмкіндіктеріне RAG қолданылады.', technologies: ['FastAPI', 'React', 'Celery', 'Redis', 'PostgreSQL', 'RAG'] },
      { id: 'shumaq', title: 'Shumaq музыка платформасы', description: 'Angular және Django REST Framework негізінде музыка тыңдауға арналған платформа.', technologies: ['Angular', 'Django REST Framework'] },
      { id: 'ml-movie-platform', title: 'ML фильмдер платформасы', description: 'Кіріктірілген ML модельдері бар фильмдер платформасы. Негізгі архитектурасы FastAPI және React негізінде құрылған.', technologies: ['FastAPI', 'React', 'ML models'] },
    ],
  },
  ru: {
    lang: 'ru',
    title: 'Khudaibergen Yerassyl — Backend Developer',
    description: 'Khudaibergen Yerassyl — backend developer, работающий с Python, FastAPI и AI & LLM инженерией.',
    nav: ['Главная', 'Обо мне', 'Проекты', 'Контакты'],
    intro: 'Проектирую и строю надёжные системы.',
    introText: 'Разрабатываю масштабируемые backend-архитектуры на Python и FastAPI и интегрирую AI-возможности в современные продукты.',
    projects: 'Проекты',
    projectNote: 'Избранные работы в области backend, AI и продуктовых платформ.',
    details: 'Подробнее',
    projectItems: [
      { id: 'online-store-ai', title: 'Онлайн-магазин', description: 'Платформа онлайн-магазина на FastAPI: Celery и Redis для фоновых задач, PostgreSQL для данных и RAG для AI-возможностей.', technologies: ['FastAPI', 'React', 'Celery', 'Redis', 'PostgreSQL', 'RAG'] },
      { id: 'shumaq', title: 'Музыкальная платформа Shumaq', description: 'Платформа для прослушивания музыки на базе Angular и Django REST Framework.', technologies: ['Angular', 'Django REST Framework'] },
      { id: 'ml-movie-platform', title: 'Платформа для просмотра фильмов', description: 'Платформа для просмотра фильмов со встроенными ML-моделями. В основе архитектуры — FastAPI и React.', technologies: ['FastAPI', 'React', 'ML models'] },
    ],
  },
  en: {
    lang: 'en',
    title: 'Khudaibergen Yerassyl — Backend Developer',
    description: 'Khudaibergen Yerassyl is a backend developer focused on Python, FastAPI and AI & LLM engineering.',
    nav: ['Home', 'About', 'Projects', 'Contact'],
    intro: 'I design and build reliable systems.',
    introText: 'I build scalable backend architectures with Python and FastAPI, then connect modern products to practical AI capabilities.',
    projects: 'Projects',
    projectNote: 'Selected work across backend, AI, and product platforms.',
    details: 'Project details',
    projectItems: [
      { id: 'online-store-ai', title: 'Online store', description: 'An online store platform built with FastAPI, using Celery and Redis for background processing, PostgreSQL for data, and RAG for AI capabilities.', technologies: ['FastAPI', 'React', 'Celery', 'Redis', 'PostgreSQL', 'RAG'] },
      { id: 'shumaq', title: 'Shumaq music platform', description: 'A music listening platform built with Angular and Django REST Framework.', technologies: ['Angular', 'Django REST Framework'] },
      { id: 'ml-movie-platform', title: 'ML movie platform', description: 'A movie platform with integrated ML models, built around FastAPI and React as its core architecture.', technologies: ['FastAPI', 'React', 'ML models'] },
    ],
  },
};

const pages = {
  home: '',
  about: 'about/',
  projects: 'projects/',
  contact: 'contact/',
};

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function staticMarkup(copy, page) {
  const pageTitle = page === 'home' ? copy.intro : `${copy.projects} — ${copy.title.split(' — ')[0]}`;
  const navigation = copy.nav.map((label, index) => {
    const slug = ['', 'about/', 'projects/', 'contact/'][index];
    return `<a href="/${copy.lang}/${slug}">${escapeHtml(label)}</a>`;
  }).join('');
  const projectMarkup = copy.projectItems.map((project) => `<article id="${project.id}"><h2>${escapeHtml(project.title)}</h2><p>${escapeHtml(project.description)}</p><p>${project.technologies.map((technology) => `<span>${escapeHtml(technology)}</span>`).join(' · ')}</p><a href="#${project.id}">${escapeHtml(copy.details)}</a></article>`).join('');
  const pageBody = page === 'projects'
    ? `<section><p>02 / work</p><h1>${escapeHtml(pageTitle)}</h1><p>${escapeHtml(copy.projectNote)}</p><div>${projectMarkup}</div></section>`
    : page === 'about'
      ? `<section><p>01 / about</p><h1>${escapeHtml(copy.nav[1])}</h1><p>${escapeHtml(copy.introText)}</p><h2>KBTU University</h2><p>Computer Science · Third-year student · English B2</p></section>`
      : page === 'contact'
        ? `<section><p>04 / contact</p><h1>${escapeHtml(copy.nav[3])}</h1><p>LinkedIn · GitHub</p><p>${escapeHtml(copy.introText)}</p></section>`
        : `<section><p>Backend developer · AI &amp; LLM engineering</p><h1>${escapeHtml(copy.intro)}</h1><p>${escapeHtml(copy.introText)}</p><a href="/${copy.lang}/projects/">${escapeHtml(copy.projects)}</a><h2>${escapeHtml(copy.projects)}</h2><div>${projectMarkup}</div></section>`;
  return `<div class="prerendered-content"><header><strong>Khudaibergen Yerassyl</strong><nav>${navigation}</nav></header><main>${pageBody}</main></div>`;
}

for (const [locale, copy] of Object.entries(locales)) {
  for (const [page, suffix] of Object.entries(pages)) {
    const directory = new URL(`./${locale}/${suffix}`, dist);
    await mkdir(directory, { recursive: true });
    const markup = staticMarkup(copy, page);
    const html = template
      .replace('<html lang="en">', `<html lang="${copy.lang}">`)
      .replace('<meta name="description" content="Khudaibergen Yerassyl is a backend developer focused on Python, FastAPI and AI & LLM engineering." />', `<meta name="description" content="${escapeHtml(copy.description)}" />`)
      .replace('<title>Khudaibergen Yerassyl — Backend Developer</title>', `<title>${escapeHtml(copy.title)}</title>`)
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    await writeFile(new URL('index.html', directory), html);
  }
}

console.log('Generated localized static routes for kk, ru and en.');
