/* =========================================================
   Soundous Talha · portfolio scripts
   1. Header: theme, menu, active link
   2. (hero artwork is pure SVG and CSS)
   3. Skills: project links and typing code card
   4. Project gallery and case studies
   5. Certificates and viewer
   6. Contact
   Content lives in js/projects.js and js/certificates.js.
   ========================================================= */
(function () {
    'use strict';

    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
    const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const PROJECTS = (window.PROJECTS || []).filter((p) => p.show);   // only show: true is published
    const CATEGORIES = window.PROJECT_CATEGORIES || {};
    const STATUS = window.PROJECT_STATUS || {};
    const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

    const toastEl = $('#toast');
    let toastTimer;
    function toast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
    }

    /* =====================================================
       1. Header
       ===================================================== */
    const header = $('#header');
    const nav = $('#nav');
    const menuBtn = $('#menuToggle');
    const links = $$('#nav a');

    function setMenu(open) {
        nav.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
    document.addEventListener('click', (e) => { if (nav.classList.contains('open') && !header.contains(e.target)) setMenu(false); });

    const sections = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
    function onScroll() {
        header.classList.toggle('scrolled', window.scrollY > 10);
        let active = null;
        sections.forEach((s) => { if (s.getBoundingClientRect().top <= innerHeight * 0.4) active = s; });
        links.forEach((a) => {
            if (active && a.getAttribute('href') === '#' + active.id) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
        });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const themeBtn = $('#themeToggle');
    // Dark is the default; light only when the visitor chooses it with the toggle.
    const currentTheme = () => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    function applyTheme(theme, save) {
        document.documentElement.dataset.theme = theme;
        themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
        if (save) { try { localStorage.setItem('theme', theme); } catch (e) { /* storage unavailable */ } }
    }
    applyTheme(currentTheme(), false);
    themeBtn.addEventListener('click', () => applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true));

    document.querySelectorAll('[data-count]').forEach((el) => {
        const n = el.dataset.count === 'projects' ? (window.PROJECTS || []).filter((p) => p.show).length : (window.CERTIFICATES || []).length;
        if (n) el.textContent = n;
    });

    /* Dialog helpers */
    let lastFocus = null;
    function openDialog(dlg, from) {
        lastFocus = from || document.activeElement;
        if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); }
        else dlg.setAttribute('open', '');
        document.body.classList.add('modal-open');
    }
    $$('dialog').forEach((dlg) => {
        dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
        dlg.addEventListener('close', () => {
            document.body.classList.remove('modal-open');
            if (location.hash.startsWith('#project-')) history.replaceState(null, '', location.pathname + location.search);
            if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
        });
    });

    /* =====================================================
       3. Skills
       ===================================================== */
    const skillUse = {};
    PROJECTS.forEach((p) => (p.skills || []).forEach((s) => { (skillUse[s] = skillUse[s] || []).push(p); }));
    $$('.chips li[data-skill]').forEach((li) => {
        const used = skillUse[li.dataset.skill];
        const label = li.textContent;
        li.textContent = '';
        const el = document.createElement(used ? 'button' : 'span');
        el.textContent = label;
        if (used) {
            el.type = 'button';
            el.dataset.skill = li.dataset.skill;
            el.title = 'Used in ' + used.map((p) => p.title).join(' and ');
        }
        li.appendChild(el);
    });
    document.addEventListener('click', (e) => {
        const b = e.target.closest('.chips button');
        if (!b) return;
        const used = skillUse[b.dataset.skill];
        $('#card-' + used[0].id).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        used.forEach((p) => selectProject(p.id));
        if (used.length > 1) toast(b.textContent + ' is used in ' + used.map((p) => p.title).join(' and '));
    });

    // The code card types itself once when it scrolls into view
    (function typeCode() {
        const code = $('#codeBlock code');
        if (!code || reduceMotion || !('IntersectionObserver' in window)) return;
        const parts = Array.from(code.childNodes).map((n) => ({ cls: n.nodeType === 1 ? n.className : '', text: n.textContent }));
        const full = code.innerHTML;
        code.closest('figure').setAttribute('aria-busy', 'true');
        code.innerHTML = '<span class="caret"></span>';
        const total = parts.reduce((n, p) => n + p.text.length, 0);
        let shown = 0;
        function render() {
            let left = shown, html = '';
            for (const p of parts) {
                if (left <= 0) break;
                const t = esc(p.text.slice(0, left));
                html += p.cls ? '<span class="' + p.cls + '">' + t + '</span>' : t;
                left -= p.text.length;
            }
            code.innerHTML = html + '<span class="caret"></span>';
        }
        const io = new IntersectionObserver((entries) => {
            if (!entries[0].isIntersecting) return;
            io.disconnect();
            const timer = setInterval(() => {
                shown += 3;
                render();
                if (shown >= total) {
                    clearInterval(timer);
                    code.innerHTML = full + '<span class="caret"></span>';
                    code.closest('figure').removeAttribute('aria-busy');
                }
            }, 16);
        }, { threshold: 0.3 });
        io.observe(code);
    })();

    /* =====================================================
       4. Project gallery
       ===================================================== */
    const ICONS = {
        ai: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
        shield: '<path d="M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6z"/><path d="M9 12l2 2 4-4"/>',
        crowd: '<circle cx="9" cy="8" r="2.5"/><circle cx="16.5" cy="9" r="2"/><path d="M4 19c0-3 2.2-5 5-5s5 2 5 5M13.5 14.6c.9-.4 1.9-.6 3-.6 2.5 0 4 1.7 4 4.5"/>',
        travel: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
        leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l7-7"/>',
        software: '<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M3 9h18"/>'
    };
    const iconFor = (p) => ICONS[p.icon] || (p.id === 'threatlens' ? ICONS.shield : ICONS[(p.categories || [])[0]] || ICONS.software);
    const GH = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-github"/></svg>';
    const EXT = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
    const courseName = (p) => (p.course ? p.course.name : '');
    const metaOf = (p) => [courseName(p) || p.kind, p.period].filter(Boolean).join(', ');

    // Gallery: one card per project, all visible at once. The whole card opens the case study.
    const grid0 = $('#projectGrid');
    const coverOf = (p) => p.cover
        ? '<img src="' + esc(p.cover.src) + '" alt="' + esc(p.cover.alt || '') + '" loading="lazy" width="1200" height="750"' + (p.cover.position ? ' style="object-position:' + esc(p.cover.position) + '"' : '') + '>'
        : '<div class="pcard-art" aria-hidden="true"><svg viewBox="0 0 24 24">' + iconFor(p) + '</svg><span>' + esc(p.title) + '</span></div>';
    grid0.innerHTML = PROJECTS.map((p) => {
        const cats = (p.categories || []).map((c) => CATEGORIES[c]).filter(Boolean).join(', ');
        const status = p.status !== 'completed' ? '<span class="pcard-status">' + esc(STATUS[p.status] || '') + '</span>' : '';
        const shots = (p.images || []).length > 1 ? '<span class="pcard-shots">' + p.images.length + ' screenshots</span>' : '';
        const ext = (p.links || [])[0];
        const isGH = ext && /github\.com/.test(ext.url);
        return '<li><article class="pcard" id="card-' + esc(p.id) + '">' +
            '<div class="pcard-media">' + coverOf(p) + status + shots + '</div>' +
            '<div class="pcard-body">' +
                '<p class="pcard-meta"><strong>' + esc(cats) + '</strong><span>' + esc(metaOf(p)) + '</span></p>' +
                '<h3><button type="button" class="pcard-open" data-project="' + esc(p.id) + '">' + esc(p.title) + '<span class="visually-hidden">: view project details</span></button></h3>' +
                (p.subtitle ? '<p class="pcard-subtitle">' + esc(p.subtitle) + '</p>' : '') +
                (p.recognition ? '<p class="pcard-award"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5L7 21l5-2.5 5 2.5-1.5-7.5"/></svg>' + esc(p.recognition) + '</p>' : '') +
                '<p class="pcard-summary">' + esc(p.summary) + '</p>' +
                '<ul class="pcard-tags" aria-label="Technologies">' + (p.tech || []).slice(0, 5).map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' +
                '<div class="pcard-foot"><span class="pcard-more" aria-hidden="true">View details</span>' +
                    (ext ? '<a class="pcard-link" href="' + esc(ext.url) + '" target="_blank" rel="noopener">' + (isGH ? GH + 'View code' : EXT + 'Kanz showcase') + '<span class="visually-hidden"> (opens in a new tab)</span></a>' : '') +
                '</div>' +
            '</div>' +
        '</article></li>';
    }).join('');
    // Kept for the skill chips and course links: bring a card into view and highlight it briefly
    function selectProject(id) {
        const card = $('#card-' + id);
        if (!card) return;
        card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash');
    }

    // Case study dialog
    const modal = $('#projectModal');
    const ul = (items) => items && items.length ? '<ul>' + items.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' : '';
    const tagList = (items) => items && items.length ? '<ul class="cs-tags">' + items.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' : '';
    const part = (title, html) => html ? '<section class="cs-part"><h3>' + esc(title) + '</h3>' + html + '</section>' : '';
    let currentShots = [];
    function showShot(car, i) {
        const n = currentShots.length;
        i = (i + n) % n;
        car.dataset.index = i;
        const img = $('.cs-shot', car), shot = currentShots[i];
        img.style.opacity = 0;
        img.onload = () => { img.style.opacity = 1; };
        img.src = shot.src; img.alt = shot.alt || '';
        $('.cs-caption', car).textContent = shot.caption || '';
        const c = $('.cs-count', car); if (c) c.textContent = (i + 1) + ' / ' + n;
        $$('.cs-thumb', car).forEach((t, k) => { if (k === i) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
    }
    modal.addEventListener('click', (e) => {
        const car = e.target.closest('.cs-carousel');
        if (!car) return;
        const i = +car.dataset.index;
        if (e.target.closest('.cs-prev')) showShot(car, i - 1);
        else if (e.target.closest('.cs-next')) showShot(car, i + 1);
        else if (e.target.closest('.cs-thumb')) showShot(car, +e.target.closest('.cs-thumb').dataset.shot);
    });
    modal.addEventListener('keydown', (e) => {
        const car = $('.cs-carousel', modal);
        if (!car || currentShots.length < 2 || !car.contains(document.activeElement)) return;
        if (e.key === 'ArrowLeft') { e.preventDefault(); showShot(car, +car.dataset.index - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); showShot(car, +car.dataset.index + 1); }
    });
    function openProject(id, from) {
        const p = byId[id];
        if (!p) return;
        $('#modalKind').textContent = (p.categories || []).map((c) => CATEGORIES[c]).filter(Boolean).join(', ');
        $('#modalTitle').textContent = p.title;
        const sub = $('#modalSubtitle'); sub.textContent = p.subtitle || ''; sub.hidden = !p.subtitle;
        const facts = [['Course', courseName(p)], ['Type', p.kind], ['When', p.period], ['Status', STATUS[p.status]], ['Recognition', p.recognition]].filter(([, v]) => v);
        const imgs = p.images && p.images.length ? p.images : (p.cover ? [p.cover] : []);
        const gallery = imgs.length
            ? '<div class="cs-carousel" data-index="0" role="group" aria-roledescription="carousel" aria-label="' + esc(p.title) + ' screenshots">' +
                '<div class="cs-stage"><img class="cs-shot" src="' + esc(imgs[0].src) + '" alt="' + esc(imgs[0].alt || '') + '">' +
                (imgs.length > 1 ? '<button type="button" class="cs-nav cs-prev" aria-label="Previous screenshot"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>' +
                                   '<button type="button" class="cs-nav cs-next" aria-label="Next screenshot"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>' : '') +
                '</div>' +
                '<div class="cs-cap"><p class="cs-caption">' + esc(imgs[0].caption || '') + '</p>' + (imgs.length > 1 ? '<p class="cs-count" aria-live="polite">1 / ' + imgs.length + '</p>' : '') + '</div>' +
                (imgs.length > 1 ? '<div class="cs-thumbs">' + imgs.map((img, k) => '<button type="button" class="cs-thumb" data-shot="' + k + '" aria-label="Show screenshot ' + (k + 1) + '"' + (k ? '' : ' aria-current="true"') + '><img src="' + esc(img.src) + '" alt="" loading="lazy"></button>').join('') + '</div>' : '') +
              '</div>'
            : '';
        currentShots = imgs;
        const links = (p.links || []).map((l) => '<a class="btn btn-primary btn-small" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>').join('');
        $('#modalBody').innerHTML =
            '<dl class="cs-facts">' + facts.map(([k, v]) => '<div><dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd></div>').join('') + '</dl>' +
            gallery +
            part('The problem', p.problem ? '<p>' + esc(p.problem) + '</p>' : '') +
            part(p.featuresLabel || 'Key features', ul(p.features)) +
            part('How it works', ul(p.implementation)) +
            part('My contributions', ul(p.contributions)) +
            part('Team', p.team ? '<p>' + esc(p.team) + '</p>' : '') +
            part('Technologies', tagList(p.tech)) +
            part('Concepts', tagList(p.concepts)) +
            (p.note ? '<p class="cs-note">' + esc(p.note) + '</p>' : '') +
            (links ? '<div class="cs-links">' + links + '</div>' : '');
        $('.modal-body', modal).scrollTop = 0;
        openDialog(modal, from);
        history.replaceState(null, '', '#project-' + p.id);
    }
    document.addEventListener('click', (e) => {
        const t = e.target.closest('[data-project]');
        if (!t) return;
        e.preventDefault();
        openProject(t.dataset.project, t);
    });
    const deep = location.hash.match(/^#project-([\w-]+)$/);
    if (deep && byId[deep[1]]) setTimeout(() => openProject(deep[1]), 80);

    /* =====================================================
       5. Certificates
       ===================================================== */
    const certs = window.CERTIFICATES || [];
    const groups = (window.CERT_GROUPS || []).filter((g) => g.id === 'all' || certs.some((c) => c.group === g.id));
    const grid = $('#certGrid');
    const filter = $('#certFilter');
    const initials = (s) => s.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 3).map((w) => w[0]).join('') || s.slice(0, 2);
    const EXT_SM = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';

    filter.innerHTML = groups.map((g, i) => {
        const n = g.id === 'all' ? certs.length : certs.filter((c) => c.group === g.id).length;
        return '<button type="button" class="filter" data-group="' + esc(g.id) + '" aria-pressed="' + (i === 0) + '">' + esc(g.label) + ' <span class="count">' + n + '</span></button>';
    }).join('');

    grid.innerHTML = certs.map((c, i) => {
        const thumb = c.image
            ? '<button type="button" class="cert-thumb" data-cert="' + i + '" aria-label="View certificate: ' + esc(c.title) + '"><img src="' + esc(c.thumb || c.image) + '" alt="" loading="lazy" width="640" height="452"></button>'
            : '<div class="cert-thumb seal-wrap" aria-hidden="true"><span>' + esc(initials(c.issuer)) + '</span></div>';
        // Actions: "View certificate" (enlarged preview) when there is an image,
        // "Verify credential" only when the issuer provides a verification page,
        // and a labeled link for showcase or portfolio pages.
        const actions = [
            c.image ? '<button type="button" class="cert-action cert-view" data-cert="' + i + '">View certificate<span class="visually-hidden">: ' + esc(c.title) + '</span></button>' : '',
            c.verify ? '<a class="cert-action" href="' + esc(c.verify) + '" target="_blank" rel="noopener">Verify credential' + EXT_SM + '<span class="visually-hidden"> for ' + esc(c.title) + ' (opens in a new tab)</span></a>' : '',
            c.link ? '<a class="cert-action" href="' + esc(c.link.url) + '" target="_blank" rel="noopener">' + esc(c.link.label) + EXT_SM + '<span class="visually-hidden"> (opens in a new tab)</span></a>' : ''
        ].filter(Boolean);
        const link = actions.length ? '<div class="cert-actions">' + actions.join('') + '</div>' : '';
        return '<li class="cert" data-group="' + esc(c.group) + '">' + thumb +
            '<div class="cert-body">' +
                '<p class="cert-meta"><span>' + esc(c.kind || '') + '</span><span>' + esc(c.date || '') + '</span></p>' +
                '<h3>' + esc(c.title) + '</h3>' +
                '<p class="cert-issuer">' + esc(c.issuer) + (c.platform ? ', ' + esc(c.platform) : '') + '</p>' +
                (c.note ? '<p class="cert-note">' + esc(c.note) + '</p>' : '') +
                link +
            '</div></li>';
    }).join('');

    filter.addEventListener('click', (e) => {
        const b = e.target.closest('.filter');
        if (!b) return;
        $$('.filter', filter).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        $$('.cert', grid).forEach((li) => { li.hidden = !(b.dataset.group === 'all' || li.dataset.group === b.dataset.group); });
    });

    const lb = $('#lightbox');
    let lbList = [], lbIndex = 0;
    function showCert(i) {
        lbIndex = (i + lbList.length) % lbList.length;
        const c = certs[lbList[lbIndex]];
        const img = $('#lbImg');
        img.style.opacity = 0;
        img.onload = () => { img.style.opacity = 1; };
        img.src = c.image;
        img.alt = 'Certificate: ' + c.title + ' from ' + c.issuer;
        $('#lbCaption').textContent = c.title + ', ' + c.issuer + (c.date ? ', ' + c.date : '');
        $('#lbPrev').hidden = $('#lbNext').hidden = lbList.length < 2;
    }
    grid.addEventListener('click', (e) => {
        const t = e.target.closest('[data-cert]');
        if (!t) return;
        lbList = [...new Set($$('.cert:not([hidden]) [data-cert]', grid).map((b) => +b.dataset.cert))];
        showCert(lbList.indexOf(+t.dataset.cert));
        openDialog(lb, t);
    });
    $('#lbPrev').addEventListener('click', () => showCert(lbIndex - 1));
    $('#lbNext').addEventListener('click', () => showCert(lbIndex + 1));
    lb.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') showCert(lbIndex - 1);
        if (e.key === 'ArrowRight') showCert(lbIndex + 1);
    });

    /* =====================================================
       6. Contact
       ===================================================== */
    const copyBtn = $('#copyEmail');
    const email = copyBtn.dataset.email;
    function fallbackCopy() {
        const ta = document.createElement('textarea');
        ta.value = email; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        ta.remove();
        toast(ok ? 'Email address copied' : 'Copy didn\'t work here. Select the address to copy it.');
    }
    copyBtn.addEventListener('click', () => {
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(email).then(() => toast('Email address copied'), fallbackCopy);
        else fallbackCopy();
    });

    $('#year').textContent = new Date().getFullYear();
})();
