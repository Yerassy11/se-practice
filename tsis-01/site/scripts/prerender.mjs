import { mkdir, readFile, writeFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/content.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { locales, translations, interfaceText, profile, projects, getLocalizedPath, getPageTitle, translateSkill } =
  await import('data:text/javascript;base64,' + Buffer.from(compiled).toString('base64'));
const dist = new URL('../dist/', import.meta.url);
const template = await readFile(new URL('index.html', dist), 'utf8');
const pages = ['home', 'about', 'projects', 'contact'];
const escapeHtml = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const link = (href, label) => '<a href="' + escapeHtml(href) + '">' + escapeHtml(label) + '</a>';

function render(locale, page) {
  const copy = translations[locale];
  const ui = interfaceText[locale];
  const navigation = pages.map((item) => { const anchor = link(getLocalizedPath(locale, item), copy.nav[item]); return item === page ? anchor.replace('<a ', '<a aria-current="page" ') : anchor; }).join(' ');
  const languages = locales.map((item) => link(getLocalizedPath(item, page), translations[item].languageName)).join(' ');
  const cards = projects.map((project) => '<article class="project-card" id="' + project.id + '"><h2>' + escapeHtml(project.title[locale]) + '</h2><p>' + escapeHtml(project.description[locale]) + '</p><p>' + escapeHtml(project.technologies.map((technology) => translateSkill(locale, technology)).join(' · ')) + '</p>' + link(getLocalizedPath(locale, 'projects') + '#' + project.id, copy.projectDetails) + '</article>').join('');
  const contact = link('https://www.linkedin.com/in/yerassyl-khudaibergen-4748b3360/', 'LinkedIn') + ' ' + link('https://github.com/Yerassy11', 'GitHub');
  const privacy = '<section><h2>' + escapeHtml(copy.privacyTitle) + '</h2><p>' + escapeHtml(copy.privacyText) + '</p></section>';
  const bodies = {
    home: '<h1>' + escapeHtml(copy.heroTitle) + '</h1><p>' + escapeHtml(copy.heroText) + '</p>' + link(getLocalizedPath(locale, 'projects'), copy.viewProjects) + '<h2>' + escapeHtml(copy.featured) + '</h2>' + cards,
    about: '<h1>' + escapeHtml(copy.nav.about) + '</h1><p>' + escapeHtml(copy.aboutLead) + '</p><h2>' + escapeHtml(copy.about.education) + '</h2><p>' + escapeHtml(copy.about.educationText) + '</p><h2>' + escapeHtml(copy.about.skills) + '</h2><p>' + escapeHtml(copy.focusItems.map((item) => item.value).join(' · ')) + '</p><h2>' + escapeHtml(copy.about.interests) + '</h2><ul>' + copy.about.interestsList.map((item) => '<li>' + escapeHtml(item) + '</li>').join('') + '</ul><h2>' + escapeHtml(copy.about.goals) + '</h2><p>' + escapeHtml(copy.about.goalsText) + '</p>',
    projects: '<h1>' + escapeHtml(copy.nav.projects) + '</h1><p>' + escapeHtml(copy.featuredText) + '</p>' + cards,
    contact: '<h1>' + escapeHtml(copy.nav.contact) + '</h1><p>' + escapeHtml(copy.contactLead) + '</p>' + contact + privacy,
  };
  return '<div class="prerendered-content"><header><strong>' + escapeHtml(profile.name) + '</strong><nav aria-label="' + escapeHtml(ui.navigation) + '">' + navigation + '</nav><nav aria-label="' + escapeHtml(ui.languageSelector) + '">' + languages + '</nav></header><main>' + bodies[page] + '</main><footer>' + contact + '<p>' + escapeHtml(copy.pendingReview) + '</p></footer></div>';
}

for (const locale of locales) {
  for (const page of pages) {
    const directory = new URL('.' + getLocalizedPath(locale, page), dist);
    await mkdir(directory, { recursive: true });
    const html = template
      .replace(/<html lang="[^"]*">/, '<html lang="' + locale + '">')
      .replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/, '<meta name="description" content="' + escapeHtml(translations[locale].heroText) + '" />')
      .replace(/<title>[^<]*<\/title>/, '<title>' + escapeHtml(getPageTitle(locale, page)) + '</title>')
      .replace('<div id="root"></div>', '<div id="root">' + render(locale, page) + '</div>');
    await writeFile(new URL('index.html', directory), html);
    if (locale === 'en' && page === 'home') await writeFile(new URL('index.html', dist), html);
  }
}
console.log('Generated 12 localized pages and the root page from shared content.');
