import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  CircleDot,
  Cpu,
  Database,
  Github,
  GraduationCap,
  Linkedin,
  Menu,
  Server,
  Target,
  Terminal,
  X,
} from 'lucide-react';
import {
  getLocaleFromPath,
  getLocalizedPath,
  getPageFromPath,
  locales,
  profile,
  projects,
  skillGroups,
  translations,
  type Locale,
  type Page,
  type Project,
} from '@/content';

const pageTitles: Record<Locale, Record<Page, string>> = {
  kk: { home: 'Khudaibergen Yerassyl — Backend Developer', about: 'Мен туралы — Khudaibergen Yerassyl', projects: 'Жобалар — Khudaibergen Yerassyl', contact: 'Байланыс — Khudaibergen Yerassyl' },
  ru: { home: 'Khudaibergen Yerassyl — Backend Developer', about: 'Обо мне — Khudaibergen Yerassyl', projects: 'Проекты — Khudaibergen Yerassyl', contact: 'Контакты — Khudaibergen Yerassyl' },
  en: { home: 'Khudaibergen Yerassyl — Backend Developer', about: 'About — Khudaibergen Yerassyl', projects: 'Projects — Khudaibergen Yerassyl', contact: 'Contact — Khudaibergen Yerassyl' },
};

const pageDescriptions: Record<Locale, string> = {
  kk: 'Khudaibergen Yerassyl — Python, FastAPI және AI & LLM инженериясына бағытталған backend developer.',
  ru: 'Khudaibergen Yerassyl — backend developer, работающий с Python, FastAPI и AI & LLM инженерией.',
  en: 'Khudaibergen Yerassyl is a backend developer focused on Python, FastAPI and AI & LLM engineering.',
};

function navigate(path: string): void {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function RouteLink({
  href,
  children,
  className,
  onNavigate,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  onNavigate?: () => void;
}) {
  return (
    <a
      className={className}
      href={href}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        onNavigate?.();
        navigate(href);
      }}
    >
      {children}
    </a>
  );
}

function LanguageSwitcher({ locale, page, onNavigate }: { locale: Locale; page: Page; onNavigate: () => void }) {
  return (
    <div className="language-switcher" aria-label="Language selector">
      {locales.map((option) => (
        <RouteLink
          key={option}
          href={`${getLocalizedPath(option, page)}${window.location.hash}`}
          className={`language-option ${locale === option ? 'is-active' : ''}`}
          onNavigate={onNavigate}
        >
          {translations[option].languageShort}
        </RouteLink>
      ))}
    </div>
  );
}

function Header({ locale, page }: { locale: Locale; page: Page }) {
  const copy = translations[locale];
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <RouteLink href={getLocalizedPath(locale, 'home')} className="brand" onNavigate={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true"><Terminal size={17} strokeWidth={2.5} /></span>
          <span>{profile.name.split(' ')[1]}</span>
        </RouteLink>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
          {(Object.keys(copy.nav) as Page[]).map((navPage) => (
            <RouteLink
              key={navPage}
              href={getLocalizedPath(locale, navPage)}
              className={`nav-link ${page === navPage ? 'is-active' : ''}`}
              onNavigate={() => setMenuOpen(false)}
            >
              {copy.nav[navPage]}
            </RouteLink>
          ))}
        </nav>
        <div className="header-actions">
          <LanguageSwitcher locale={locale} page={page} onNavigate={() => setMenuOpen(false)} />
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
            <span>{menuOpen ? copy.closeMenu : copy.menu}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer({ locale }: { locale: Locale }) {
  const copy = translations[locale];
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p className="footer-note">{copy.footerNote}</p>
        </div>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/yerassyl-khudaibergen-4748b3360/" target="_blank" rel="noreferrer" className="footer-link">
            <Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} />
          </a>
          <a href="https://github.com/Yerassy11" target="_blank" rel="noreferrer" className="footer-link">
            <Github size={16} /> GitHub <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}

function PageIntro({ eyebrow, title, text, dark = false }: { eyebrow: string; title: string; text: string; dark?: boolean }) {
  return (
    <section className={`page-intro ${dark ? 'page-intro-dark' : ''}`}>
      <div className="page-intro-inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-intro-text">{text}</p>
      </div>
    </section>
  );
}

function SystemPreview({ locale }: { locale: Locale }) {
  const copy = translations[locale];
  return (
    <div className="system-preview" role="img" aria-label={copy.focusTitle}>
      <div className="preview-topbar">
        <span className="preview-dots"><i /><i /><i /></span>
        <span className="preview-label">yerassyl.systems</span>
        <span className="preview-status"><CircleDot size={12} /> online</span>
      </div>
      <div className="preview-content">
        <div className="preview-code">
          <span className="code-muted">01</span><span><b className="code-keyword">async def</b> <b className="code-function">build_system</b>():</span>
          <span className="code-muted">02</span><span className="code-indent"><b className="code-keyword">return</b> reliable(</span>
          <span className="code-muted">03</span><span className="code-indent-two">architecture=<b className="code-string">"scalable"</b>,</span>
          <span className="code-muted">04</span><span className="code-indent-two">intelligence=<b className="code-string">"practical"</b></span>
          <span className="code-muted">05</span><span className="code-indent">)</span>
        </div>
        <div className="preview-metrics">
          <div><span>01</span><strong>backend</strong><small>first</small></div>
          <div><span>02</span><strong>AI / LLM</strong><small>focused</small></div>
          <div><span>03</span><strong>systems</strong><small>minded</small></div>
        </div>
      </div>
      <div className="preview-footer"><span>Python</span><span>FastAPI</span><span>PostgreSQL</span><span>Docker</span></div>
    </div>
  );
}

function FocusGrid({ locale }: { locale: Locale }) {
  const copy = translations[locale];
  const icons = [Server, Cpu, Database];
  return (
    <div className="focus-grid">
      {copy.focusItems.map((item, index) => {
        const Icon = icons[index];
        return (
          <div className="focus-card" key={item.label}>
            <span className="focus-index">0{index + 1}</span>
            <Icon size={22} strokeWidth={1.7} />
            <h3>{item.label}</h3>
            <p>{item.value}</p>
          </div>
        );
      })}
    </div>
  );
}

function HomePage({ locale }: { locale: Locale }) {
  const copy = translations[locale];
  return (
    <main>
      <section className="hero-shell">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1>{copy.heroTitle}</h1>
            <p className="hero-text">{copy.heroText}</p>
            <div className="hero-actions">
              <RouteLink href={getLocalizedPath(locale, 'projects')} className="button button-primary">
                {copy.viewProjects} <ArrowRight size={17} />
              </RouteLink>
              <RouteLink href={getLocalizedPath(locale, 'contact')} className="button button-quiet">
                {copy.contactMe} <ArrowUpRight size={16} />
              </RouteLink>
            </div>
            <div className="hero-meta"><span>{profile.university}</span><span className="meta-divider" /><span>{profile.location}</span></div>
          </div>
          <div className="hero-visual"><SystemPreview locale={locale} /></div>
        </div>
      </section>
      <section className="section section-light focus-section">
        <div className="section-heading-row">
          <div><p className="section-kicker">{copy.currentFocus}</p><h2>{copy.focusTitle}</h2></div>
          <p className="section-intro">{copy.focusText}</p>
        </div>
        <FocusGrid locale={locale} />
      </section>
      <section className="section section-dark featured-section">
        <div className="section-heading-row">
          <div><p className="section-kicker">03 / {copy.featured}</p><h2>{copy.featured}</h2></div>
          <RouteLink href={getLocalizedPath(locale, 'projects')} className="text-link">{copy.allProjects} <ArrowRight size={16} /></RouteLink>
        </div>
        <div className="featured-project-grid">
          {projects.slice(0, 3).map((project) => (
            <RouteLink key={project.id} href={`${getLocalizedPath(locale, 'projects')}#${project.id}`} className="featured-project-card">
              <div className="featured-project-top"><span>/ {project.id}</span><ArrowUpRight size={17} /></div>
              <h3>{project.title[locale]}</h3>
              <p>{project.description[locale]}</p>
              <div className="technology-list">{project.technologies.slice(0, 4).map((technology) => <span key={technology}>{technology}</span>)}</div>
              <span className="project-detail-link">{copy.projectDetails} <ArrowRight size={15} /></span>
            </RouteLink>
          ))}
        </div>
      </section>
    </main>
  );
}

function AboutPage({ locale }: { locale: Locale }) {
  const copy = translations[locale];
  return (
    <main>
      <PageIntro eyebrow="01 / about" title={copy.nav.about} text={copy.aboutLead} />
      <section className="section section-light about-layout">
        <div className="about-sidebar"><p className="section-kicker">{profile.name}</p><p className="sidebar-role">{profile.role}</p><div className="sidebar-line" /><p className="sidebar-note">{copy.pendingReview}</p></div>
        <div className="about-content">
          <div className="about-feature">
            <div className="about-feature-icon"><GraduationCap size={25} /></div>
            <div><p className="section-kicker">{copy.about.education}</p><h2>{copy.about.educationText}</h2></div>
          </div>
          <div className="content-block"><p className="section-kicker">{copy.about.skills}</p><div className="skill-groups">{skillGroups.map((group) => <div className="skill-group" key={group.label}><h3>{group.label}</h3><div className="skill-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div></div>
          <div className="about-columns">
            <div className="content-block"><p className="section-kicker">{copy.about.interests}</p><ul className="interest-list">{copy.about.interestsList.map((interest) => <li key={interest}><BookOpen size={16} />{interest}</li>)}</ul></div>
            <div className="content-block"><p className="section-kicker">{copy.about.goals}</p><p className="body-copy">{copy.about.goalsText}</p><div className="goal-mark"><Target size={18} /> <span>01 / direction</span></div></div>
          </div>
        </div>
      </section>
    </main>
  );
}

function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const copy = translations[locale];
  return <article className="project-card" id={project.id}><div className="project-card-top"><span className="project-number">/ {project.id}</span><ArrowUpRight size={18} /></div><h2>{project.title[locale]}</h2><p>{project.description[locale]}</p><div className="technology-list">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div><a className="project-detail-link" href={`#${project.id}`}>{copy.projectDetails} <ArrowRight size={15} /></a></article>;
}

function ProjectsPage({ locale }: { locale: Locale }) {
  const copy = translations[locale];
  const [query, setQuery] = useState('');
  const [technology, setTechnology] = useState('all');
  const technologies = useMemo(() => Array.from(new Set(projects.flatMap((project) => project.technologies))).sort(), []);
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredProjects = projects.filter((project) => {
    const matchesQuery = !normalizedQuery || project.title[locale].toLocaleLowerCase().includes(normalizedQuery);
    const matchesTechnology = technology === 'all' || project.technologies.includes(technology);
    return matchesQuery && matchesTechnology;
  });
  return (
    <main>
      <PageIntro eyebrow="02 / work" title={copy.nav.projects} text={copy.featuredText} />
      <section className="section section-light projects-section">
        {projects.length > 0 && <div className="filter-panel"><div className="filter-heading"><p className="section-kicker">{copy.filterLabel}</p><span>{filteredProjects.length} {filteredProjects.length === 1 ? copy.results : copy.resultPlural}</span></div><div className="filter-controls"><label><span>{copy.searchLabel}</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.searchPlaceholder} /></label><label><span>{copy.technologyLabel}</span><select value={technology} onChange={(event) => setTechnology(event.target.value)}><option value="all">{copy.allTechnologies}</option>{technologies.map((item) => <option key={item} value={item}>{item}</option>)}</select><ChevronDown size={16} /></label><button type="button" className="reset-button" onClick={() => { setQuery(''); setTechnology('all'); }}>{copy.resetFilters}</button></div></div>}
        {filteredProjects.length > 0 ? <div className="project-grid">{filteredProjects.map((project) => <ProjectCard key={project.id} project={project} locale={locale} />)}</div> : <div className="project-empty project-empty-light"><div className="empty-orbit"><span /><span /><span /></div><div><p className="empty-label">{copy.filterLabel}</p><h2>{projects.length > 0 ? copy.noResults : copy.noProjects}</h2><p>{projects.length > 0 ? copy.noResultsText : copy.noProjectsText}</p></div></div>}
      </section>
    </main>
  );
}

function ContactPage({ locale }: { locale: Locale }) {
  const copy = translations[locale];
  return (
    <main>
      <PageIntro eyebrow="04 / contact" title={copy.nav.contact} text={copy.contactLead} dark />
      <section className="section section-dark contact-section">
        <div className="contact-layout">
          <div><p className="section-kicker">{copy.professionalLinks}</p><h2>Let’s build something<br /><em>dependable.</em></h2><p className="contact-support">{profile.role}</p></div>
          <div className="contact-links"><a href="https://www.linkedin.com/in/yerassyl-khudaibergen-4748b3360/" target="_blank" rel="noreferrer" className="contact-link"><span className="contact-link-icon"><Linkedin size={22} /></span><span><strong>LinkedIn</strong><small>yerassyl-khudaibergen</small></span><ArrowUpRight size={18} /></a><a href="https://github.com/Yerassy11" target="_blank" rel="noreferrer" className="contact-link"><span className="contact-link-icon"><Github size={22} /></span><span><strong>GitHub</strong><small>Yerassy11</small></span><ArrowUpRight size={18} /></a></div>
        </div>
        <div className="privacy-box"><Check size={18} /><div><p className="section-kicker">{copy.privacyTitle}</p><p>{copy.privacyText}</p></div></div>
      </section>
    </main>
  );
}

function App() {
  const [location, setLocation] = useState(() => window.location.pathname);
  useEffect(() => {
    const handlePopState = () => setLocation(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);
  const locale = getLocaleFromPath(location);
  const page = getPageFromPath(location);
  const copy = translations[locale];
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = pageTitles[locale][page];
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', pageDescriptions[locale]);
  }, [locale, page]);
  return <div className={`app-shell page-${page}`}><Header locale={locale} page={page} />{page === 'home' && <HomePage locale={locale} />}{page === 'about' && <AboutPage locale={locale} />}{page === 'projects' && <ProjectsPage locale={locale} />}{page === 'contact' && <ContactPage locale={locale} />}<Footer locale={locale} /><div className="translation-note" aria-label={copy.pendingReview}><span /><span>{copy.pendingReview}</span></div></div>;
}

export default App;
