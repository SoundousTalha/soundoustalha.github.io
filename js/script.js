/* =========================================================
   Soundous Talha · portfolio scripts
   1. Header: theme, menu, active link
   2. (hero artwork is pure SVG and CSS)
   3. Skills: project links and typing code card
   4. Project showcase and case studies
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
        selectProject(used[0].id);
        $('#projects').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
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
       4. Project showcase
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

    const list = $('#showcaseList');
    const panel = $('#showcasePanel');
    list.innerHTML = PROJECTS.map((p, i) =>
        '<button type="button" role="tab" class="show-tab" id="tab-' + esc(p.id) + '" data-id="' + esc(p.id) + '" aria-controls="showcasePanel" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : '') + '>' +
            '<span class="show-icon" aria-hidden="true"><svg viewBox="0 0 24 24">' + iconFor(p) + '</svg></span>' +
            '<span class="show-title">' + esc(p.title) + '</span>' +
            '<span class="show-sub">' + esc(p.status !== 'completed' ? STATUS[p.status] : metaOf(p)) + '</span>' +
        '</button>'
    ).join('');
    const tabs = $$('.show-tab', list);

    function renderPanel(p) {
        const media = p.cover
            ? '<img src="' + esc(p.cover.src) + '" alt="' + esc(p.cover.alt || '') + '" width="1200" height="744">'
            : '<div class="panel-art" data-icon="' + esc(p.icon || '') + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + iconFor(p) + '</svg><span aria-hidden="true">' + esc(p.title) + '</span></div>';
        const status = p.status !== 'completed' ? '<span class="panel-status">' + esc(STATUS[p.status] || '') + '</span>' : '';
        const ext = (p.links || [])[0];
        const isGH = ext && /github\.com/.test(ext.url);
        const cats = (p.categories || []).map((c) => CATEGORIES[c]).filter(Boolean).join(', ');
        panel.setAttribute('aria-labelledby', 'tab-' + p.id);
        panel.innerHTML =
            '<div class="panel-media">' + media + status + '</div>' +
            '<div class="panel-body">' +
                '<p class="panel-meta"><strong>' + esc(cats) + '</strong><span>' + esc(metaOf(p)) + '</span></p>' +
                '<h3>' + esc(p.title) + '</h3>' +
                '<p>' + esc(p.summary) + '</p>' +
                '<ul class="panel-tags">' + (p.tech || []).slice(0, 6).map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' +
                '<div class="panel-actions">' +
                    '<button type="button" class="btn btn-primary btn-small" data-project="' + esc(p.id) + '">Read the case study</button>' +
                    (ext ? '<a class="btn btn-soft btn-small" href="' + esc(ext.url) + '" target="_blank" rel="noopener">' + (isGH ? GH + 'View code' : EXT + 'Kanz showcase') + '<span class="visually-hidden"> (opens in a new tab)</span></a>' : '') +
                '</div>' +
            '</div>';
        panel.classList.remove('swap');
        void panel.offsetWidth;
        panel.classList.add('swap');
    }
    function selectProject(id, focus) {
        const p = byId[id];
        if (!p) return;
        tabs.forEach((t) => {
            const on = t.dataset.id === id;
            t.setAttribute('aria-selected', String(on));
            t.tabIndex = on ? 0 : -1;
            if (on && focus) { t.focus(); }
            if (on) t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        });
        renderPanel(p);
    }
    tabs.forEach((t, i) => {
        t.addEventListener('click', () => selectProject(t.dataset.id));
        t.addEventListener('keydown', (e) => {
            const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
            if (step) { e.preventDefault(); selectProject(tabs[(i + step + tabs.length) % tabs.length].dataset.id, true); }
        });
    });
    if (PROJECTS.length) renderPanel(PROJECTS[0]);

    // Case study dialog
    const modal = $('#projectModal');
    const ul = (items) => items && items.length ? '<ul>' + items.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' : '';
    const tagList = (items) => items && items.length ? '<ul class="cs-tags">' + items.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' : '';
    const part = (title, html) => html ? '<section class="cs-part"><h3>' + esc(title) + '</h3>' + html + '</section>' : '';
    function openProject(id, from) {
        const p = byId[id];
        if (!p) return;
        $('#modalKind').textContent = (p.categories || []).map((c) => CATEGORIES[c]).filter(Boolean).join(', ');
        $('#modalTitle').textContent = p.title;
        const facts = [['Course', courseName(p)], ['Type', p.kind], ['When', p.period], ['Status', STATUS[p.status]]].filter(([, v]) => v);
        const gallery = p.images && p.images.length
            ? '<div class="cs-gallery">' + p.images.map((img) => '<figure><img src="' + esc(img.src) + '" alt="' + esc(img.alt) + '" loading="lazy"><figcaption>' + esc(img.caption || '') + '</figcaption></figure>').join('') + '</div>'
            : '';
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
        if (t.classList.contains('course-link')) selectProject(t.dataset.project);
        openProject(t.dataset.project, t);
    });
    const deep = location.hash.match(/^#project-([\w-]+)$/);
    if (deep && byId[deep[1]]) setTimeout(() => { selectProject(deep[1]); openProject(deep[1]); }, 80);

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
