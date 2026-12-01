'use strict';
const app = document.getElementById('app');
let selectedCategory = 'All projects';
let searchTerm = '';
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pages = {
 about: {title:'A little studio. Endless possibilities.',content:'<p>Welcome to <strong>Air Dry Clay Ideas &amp; DIY Crafts</strong>, a journal for people who like to make something with their hands.</p><img src="assets/studio.png" alt="Clay tools, natural linen, and handmade projects on a sunny studio table"><p>Here, a spare afternoon becomes a botanical dish, a little pinch pot, or a whimsical woodland ornament. Our projects celebrate soft edges, earthy colors, and the lovely variations that make handmade objects feel personal.</p><h2>Our approach</h2><p>Start small, practice a useful technique, and give your clay time to dry. Every guide includes materials, shaping advice, finishing ideas, and ways to make the project your own.</p><p>The photographs are generated project illustrations. Use them as creative inspiration; your clay, tools, and finishing choices will influence your results.</p><h2>Make with care</h2><p>These air dry clay projects are decorative. Follow your clay and finish manufacturers\' directions. Keep finished pieces away from food, drinking water, open flames, and prolonged moisture unless the materials are specifically rated for that use.</p><a class="text-link" href="#projects">Explore the clay patterns</a>'},
 privacy:{title:'Privacy',content:'<p>This local version of Dry Clay Crafts has no analytics, advertising scripts, account registration, or contact form. Saving a project stores its identifier in your browser\'s local storage. You can remove a saved project with the same button, or clear this site\'s storage in your browser settings.</p><p>The page requests fonts from Google Fonts when connected to the internet. Those requests disclose ordinary connection information to that provider. All craft images and article files are served from this project.</p><p>If the site is published, the hosting provider may process connection logs under its own policies. Review this page before adding analytics, advertising, forms, or other integrations.</p>'},
 terms:{title:'A few studio notes',content:'<p>Our articles and images offer creative inspiration for decorative air dry clay projects. Results depend on the materials, drying conditions, and techniques you use.</p><p>Follow the instructions supplied with your clay, paints, sealers, and tools. Adult supervision is appropriate for activities involving sharp tools or small parts. A decorative sealer does not automatically make air dry clay food safe, waterproof, or heat resistant.</p><p>Images are illustrative project concepts. Save a link for your personal inspiration, and contact the site owner before republishing complete articles or images.</p>'},
 contact:{title:'Let’s talk clay.',content:'<p>Have a project question or a lovely idea for the journal? We would love to hear it.</p><p>The studio contact address has not been configured yet. For now, keep your questions and notes alongside the project using your own notebook.</p><p><a class="text-link" href="#projects">Back to the project library</a></p>'}
};

const siteTitle = 'Air Dry Clay Ideas & DIY Crafts';
const categories = ['All projects', ...new Set(posts.map(post => post.category))];

function projectCard(post) {
  return `
    <article class="card">
      <a href="#${post.id}" aria-labelledby="title-${post.id}">
        <div class="card-image">
          <img src="${escapeHTML(post.image)}" alt="${escapeHTML(post.alt)}" loading="lazy" width="640" height="480">
          <span class="category">${escapeHTML(post.category)}</span>
        </div>
        <div class="card-copy">
          <span class="card-level">${escapeHTML(post.level)}</span>
          <h3 id="title-${post.id}">${escapeHTML(post.title)}</h3>
          <p>${escapeHTML(post.summary)}</p>
          <span class="read-link">Read the guide</span>
        </div>
      </a>
    </article>`;
}

function renderCards() {
  const query = searchTerm.trim().toLowerCase();
  const matching = posts.filter(post =>
    (selectedCategory === 'All projects' || post.category === selectedCategory) &&
    `${post.title} ${post.category} ${post.summary}`.toLowerCase().includes(query)
  );
  document.getElementById('project-grid').innerHTML = matching.length
    ? matching.map(projectCard).join('')
    : '<p class="empty">No projects match. Try a different search or category.</p>';
  document.getElementById('result-count').textContent = `${matching.length} ${matching.length === 1 ? 'project' : 'projects'}`;
  app.querySelectorAll('[data-filter]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === selectedCategory));
  });
}

function renderHome() {
  app.innerHTML = `
    <section class="hero wrap" aria-labelledby="hero-title">
      <div class="hero-copy">
        <h1 id="hero-title">Air Dry Clay Ideas <em>&amp; DIY Crafts</em></h1>
        <p>Make botanical dishes, sculpt little woodland scenes, or learn to shape your first pinch pot. All with air dry clay and a few simple tools.</p>
        <a class="button" href="#projects">Explore clay projects</a>
      </div>
      <figure class="hero-visual">
        <img src="assets/hero-lavender.png" alt="Hands holding a scalloped clay dish beside dried flowers and a rolling pin on a lavender worktable" width="1448" height="1086" fetchpriority="high">
      </figure>
    </section>
    <section class="project-section" id="projects" aria-labelledby="library-title">
      <div class="wrap">
        <div class="section-head">
          <h2 id="library-title">Find your next project</h2>
          <p>Step-by-step guides for simple clay shapes and decorative details.</p>
        </div>
        <div class="library-tools">
          <div class="filters" role="group" aria-label="Filter projects by category">
            ${categories.map(category => `<button type="button" class="filter" data-filter="${escapeHTML(category)}" aria-pressed="false">${escapeHTML(category)}</button>`).join('')}
          </div>
          <label class="search-field">
            <span class="sr-only">Search projects</span>
            <input type="search" id="search" placeholder="Search projects" value="${escapeHTML(searchTerm)}">
          </label>
        </div>
        <p class="result-count" id="result-count" aria-live="polite"></p>
        <div class="grid" id="project-grid"></div>
      </div>
    </section>
    <section class="studio wrap" aria-labelledby="studio-title">
      <img src="assets/studio.png" alt="Clay tools and handmade pieces arranged on a studio table" loading="lazy" width="900" height="750">
      <div class="studio-copy">
        <h2 id="studio-title">New to air dry clay?</h2>
        <p>Start with a shallow dish and a leaf with raised veins. You’ll practice rolling an even slab and pressing texture into clay.</p>
        <a class="button" href="#botanical-clay-trinket-dishes">Make a botanical dish</a>
      </div>
    </section>`;
  renderCards();
  app.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      selectedCategory = button.dataset.filter;
      renderCards();
    });
  });
  document.getElementById('search').addEventListener('input', event => {
    searchTerm = event.target.value;
    renderCards();
  });
}

function savedIds() {
  try {
    const ids = JSON.parse(localStorage.getItem('clay-saved') || '[]');
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

function renderPost(post) {
  const saved = savedIds().includes(post.id);
  app.innerHTML = `
    <div class="wrap">
      <a class="back" href="#projects">All projects</a>
      <article class="article">
        <header class="article-header">
          <span class="eyebrow">${escapeHTML(post.category)} · ${escapeHTML(post.level)}</span>
          <h1>${escapeHTML(post.title)}</h1>
          <div class="article-meta"><img src="assets/blog-avatar-v2.png" alt="" width="36" height="36"><span>Dry Clay Crafts · ${escapeHTML(post.date)} · ${post.readTime} min read</span></div>
        </header>
        <img class="article-cover" src="${escapeHTML(post.image)}" alt="${escapeHTML(post.alt)}" width="1024" height="1024">
        <div class="article-actions">
          <button type="button" id="save-project" aria-pressed="${saved}">${saved ? 'Saved' : 'Save this project'}</button>
          <button type="button" id="copy-link">Copy project link</button>
          <button type="button" id="print-project">Print guide</button>
        </div>
        <p class="notice" id="notice" role="status"></p>
        <div class="article-body">${post.content}</div>
        <a class="button" href="#projects">Browse more projects</a>
      </article>
    </div>`;
  const notice = document.getElementById('notice');
  document.getElementById('save-project').addEventListener('click', event => {
    const button = event.currentTarget;
    const ids = savedIds();
    const wasSaved = ids.includes(post.id);
    try {
      localStorage.setItem('clay-saved', JSON.stringify(wasSaved ? ids.filter(id => id !== post.id) : [...ids, post.id]));
      button.textContent = wasSaved ? 'Save this project' : 'Saved';
      button.setAttribute('aria-pressed', String(!wasSaved));
      notice.textContent = wasSaved ? 'Project removed from your saved list.' : 'Project saved in this browser.';
    } catch {
      notice.textContent = 'Browser storage is unavailable. You can bookmark this page to keep the project.';
    }
  });
  document.getElementById('copy-link').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      notice.textContent = 'Project link copied.';
    } catch {
      notice.textContent = 'Copy the project address from your browser’s address bar.';
    }
  });
  document.getElementById('print-project').addEventListener('click', () => window.print());
}

function route(focusContent = false) {
  const key = location.hash.slice(1);
  const isLibrary = key === 'projects';
  const post = posts.find(item => item.id === key);
  const page = Object.hasOwn(pages, key) ? pages[key] : null;
  const active = key === '' ? 'home' : (isLibrary || post) ? 'projects' : key;
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === active) {
      link.setAttribute('aria-current', isLibrary ? 'location' : 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  if (!key || isLibrary) {
    if (!document.getElementById('projects')) renderHome();
    document.title = siteTitle;
  } else if (post) {
    renderPost(post);
    document.title = `${post.title} | Dry Clay Crafts`;
  } else {
    const title = page ? page.title : 'Page not found';
    const content = page ? page.content : '<p>Choose a project from the <a href="#projects">project library</a>.</p>';
    app.innerHTML = `<div class="wrap"><a class="back" href="#">Home</a><article class="static-page"><h1>${title}</h1>${content}</article></div>`;
    document.title = `${title} | Dry Clay Crafts`;
  }

  if (isLibrary) {
    const section = document.getElementById('projects');
    if (focusContent) {
      const heading = document.getElementById('library-title');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    section.scrollIntoView();
  } else {
    if (focusContent) app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  app.focus();
  app.scrollIntoView();
});
window.addEventListener('hashchange', () => route(true));
route();
