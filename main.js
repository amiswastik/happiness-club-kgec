/**
 * Happyness Club KGEC — Portal Hydration & Gentle Interactions
 */
(function () {
  'use strict';

  const ICONS = {
    'book-open':
      '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    compass:
      '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    feather:
      '<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',
    'heart-handshake':
      '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/><path d="m18 15-2-2"/><path d="m15 18-2-2"/>',
    coffee:
      '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
    'calendar-heart':
      '<path d="M3 10h18V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7"/><path d="M8 2v4"/><path d="M16 2v4"/><path d="M21.29 14.7a2.43 2.43 0 0 0-2.65-.52c-.3.12-.57.3-.8.53l-.34.34-.35-.34a2.43 2.43 0 0 0-2.65-.53c-.3.12-.56.3-.79.53-.95.94-1 2.53.2 3.74L17.5 22l3.6-3.55c1.2-1.21 1.14-2.8.19-3.74Z"/>',
    sparkles:
      '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
    'message-circle-heart':
      '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M15.8 9.2a2.5 2.5 0 0 0-3.5 0l-.3.4-.35-.3a2.42 2.42 0 1 0-3.2 3.6l3.6 3.5 3.6-3.5c1.2-1.2 1.1-2.7.2-3.7"/>',
    sun:
      '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    'arrow-up-right':
      '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    instagram:
      '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
    mail:
      '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    linkedin:
      '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    globe:
      '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  };

  function renderIcon(name, className) {
    const paths = ICONS[name] || '';
    return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderForumDivisions(divisions) {
    const container = document.getElementById('forum-divisions-grid');
    if (!container || !Array.isArray(divisions)) return;

    container.innerHTML = divisions
      .map((item) => {
        const isAnon = Boolean(item.isAnonymous);
        const cardSurface = isAnon
          ? 'bg-terracotta-tint border-terracotta shadow-terracotta-soft hover:shadow-terracotta-hover'
          : 'bg-linen border-sand shadow-ambient hover:shadow-ambient-hover hover:border-sage/70';
        const iconContainer = isAnon
          ? 'bg-terracotta-pill border-terracotta/50 text-terracotta-text'
          : 'bg-alabaster border-sand text-sage-muted';
        const arrowColor = isAnon
          ? 'text-terracotta-text/80 group-hover:text-terracotta-text'
          : 'text-slate group-hover:text-sage-muted';

        const badgeHtml = isAnon
          ? `<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-terracotta-pill border border-terracotta/60 text-terracotta-text">${escapeHtml(
              item.badgeText || 'Anonymous'
            )}</span>`
          : '';

        return `
          <a
            id="${escapeHtml(item.id)}"
            href="${escapeHtml(item.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="group relative flex flex-col justify-between ${escapeHtml(
              item.spanClass
            )} rounded-2xl md:rounded-3xl border p-7 md:p-8 transition-all duration-300 ease-in-out hover:-translate-y-1 ${cardSurface}"
          >
            <div>
              <div class="flex items-start justify-between gap-4 mb-6">
                <div class="flex items-center gap-3 flex-wrap">
                  <div class="w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 transition-colors duration-300 ${iconContainer}">
                    ${renderIcon(item.icon, 'w-5 h-5')}
                  </div>
                  ${badgeHtml}
                </div>
                <span class="inline-flex items-center justify-center w-8 h-8 rounded-full transition-transform duration-300 ease-in-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${arrowColor}">
                  ${renderIcon('arrow-up-right', 'w-5 h-5')}
                </span>
              </div>

              <h3 class="font-serif text-xl md:text-2xl font-medium text-charcoal tracking-tight mb-3">
                ${escapeHtml(item.title)}
              </h3>
              <p class="text-sm md:text-[15px] leading-relaxed text-slate">
                ${escapeHtml(item.description)}
              </p>
            </div>

            <div class="mt-7 pt-4 border-t ${
              isAnon ? 'border-terracotta/25' : 'border-sand/70'
            } flex items-center justify-between text-xs font-medium ${
          isAnon ? 'text-terracotta-text' : 'text-sage-muted'
        }">
              <span>${isAnon ? 'Share safely &amp; anonymously' : 'Open discussion form'}</span>
              <span class="opacity-70 group-hover:opacity-100 transition-opacity duration-300">Google Form</span>
            </div>
          </a>
        `;
      })
      .join('');
  }

  function renderClubDomains(domains) {
    const container = document.getElementById('club-domains-grid');
    if (!container || !Array.isArray(domains)) return;

    container.innerHTML = domains
      .map(
        (domain) => `
          <div class="w-full sm:w-[calc(50%-0.65rem)] lg:w-[calc(33.333%-0.9rem)] bg-linen border border-sand rounded-2xl p-6 shadow-ambient transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-ambient-hover">
            <div class="w-10 h-10 rounded-xl bg-alabaster border border-sand text-sage-muted flex items-center justify-center mb-4">
              ${renderIcon(domain.icon, 'w-5 h-5')}
            </div>
            <h3 class="font-sans text-base font-semibold text-charcoal mb-1.5">
              ${escapeHtml(domain.title)}
            </h3>
            <p class="text-sm leading-relaxed text-slate">
              ${escapeHtml(domain.description)}
            </p>
          </div>
        `
      )
      .join('');
  }

  function renderMemberContactLinks(member) {
    const links = [];
    if (member.email) {
      links.push(
        `<a href="mailto:${escapeHtml(
          member.email
        )}" aria-label="Email ${escapeHtml(
          member.name
        )}" class="p-2 rounded-full text-slate hover:text-charcoal hover:bg-alabaster transition-colors duration-300">${renderIcon(
          'mail',
          'w-4 h-4'
        )}</a>`
      );
    }
    if (member.linkedin) {
      links.push(
        `<a href="${escapeHtml(
          member.linkedin
        )}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(
          member.name
        )} on LinkedIn" class="p-2 rounded-full text-slate hover:text-charcoal hover:bg-alabaster transition-colors duration-300">${renderIcon(
          'linkedin',
          'w-4 h-4'
        )}</a>`
      );
    }
    if (!links.length) return '';
    return `<div class="mt-3 flex items-center justify-center gap-1">${links.join('')}</div>`;
  }

  function renderLeadership(leadership) {
    if (!leadership) return;

    const facultyContainer = document.getElementById('faculty-coordinator-card');
    const convenorsContainer = document.getElementById('student-convenors-grid');

    if (facultyContainer && leadership.facultyCoordinator) {
      const faculty = leadership.facultyCoordinator;
      const avatarHtml = faculty.photo
        ? `<img
            src="${escapeHtml(faculty.photo)}"
            alt="${escapeHtml(faculty.name)}"
            decoding="async"
            class="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover ${escapeHtml(
              faculty.photoPosition || 'object-top'
            )} border border-sand shrink-0 bg-oat"
          />`
        : `<div class="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-oat border border-sand flex items-center justify-center font-serif text-2xl font-medium text-sage-muted shrink-0" aria-hidden="true">DG</div>`;

      facultyContainer.innerHTML = `
        <article class="max-w-xl mx-auto bg-linen border border-sand rounded-3xl p-6 sm:p-8 shadow-ambient flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          ${avatarHtml}
          <div class="min-w-0">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-oat text-sage-muted mb-2.5">
              ${escapeHtml(faculty.role)}
            </span>
            <h3 class="font-serif text-2xl font-medium text-charcoal tracking-tight">
              ${escapeHtml(faculty.name)}
            </h3>
            <p class="text-sm text-slate mt-1">
              ${escapeHtml(faculty.affiliation)}
            </p>
            ${renderMemberContactLinks(faculty)}
          </div>
        </article>
      `;
    }

    if (convenorsContainer && Array.isArray(leadership.studentConvenors)) {
      convenorsContainer.innerHTML = leadership.studentConvenors
        .map((convenor) => {
          const avatarHtml = convenor.photo
            ? `<img
                src="${escapeHtml(convenor.photo)}"
                alt="${escapeHtml(convenor.name)}"
                decoding="async"
                class="w-24 h-24 rounded-full object-cover ${escapeHtml(
                  convenor.photoPosition || 'object-top'
                )} border border-sand mx-auto mb-5 bg-oat"
              />`
            : `<div class="w-24 h-24 rounded-full bg-terracotta-tint border border-terracotta/50 flex items-center justify-center font-serif text-xl font-medium text-terracotta-text mx-auto mb-5" aria-hidden="true">${escapeHtml(
                convenor.initials || ''
              )}</div>`;

          return `
            <article class="bg-linen border border-sand rounded-2xl p-6 text-center shadow-ambient transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-ambient-hover flex flex-col items-center">
              ${avatarHtml}
              <h4 class="font-serif text-lg font-medium text-charcoal leading-snug">
                ${escapeHtml(convenor.name)}
              </h4>
              <p class="text-xs font-semibold uppercase tracking-wider text-sage-muted mt-1.5">
                ${escapeHtml(convenor.departmentYear)}
              </p>
              <p class="text-sm text-slate mt-1">
                ${escapeHtml(convenor.role)}
              </p>
              ${renderMemberContactLinks(convenor)}
            </article>
          `;
        })
        .join('');
    }
  }

  function renderFooterLinks(socialLinks) {
    const container = document.getElementById('footer-social-links');
    if (!container || !Array.isArray(socialLinks)) return;

    container.innerHTML = socialLinks
      .map(
        (link) => `
          <a
            href="${escapeHtml(link.href)}"
            target="${link.href.startsWith('mailto:') ? '_self' : '_blank'}"
            rel="${link.href.startsWith('mailto:') ? '' : 'noopener noreferrer'}"
            aria-label="${escapeHtml(link.label)}"
            class="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium text-slate hover:text-charcoal bg-linen border border-sand hover:border-sage/60 transition-all duration-300 ease-in-out"
          >
            ${renderIcon(link.icon, 'w-3.5 h-3.5')}
            <span>${escapeHtml(link.label)}</span>
          </a>
        `
      )
      .join('');
  }

  function setupAnonymousSpotlight() {
    const ctaLinks = document.querySelectorAll('a[href="#the-unspoken"]');
    ctaLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        const target = document.getElementById('the-unspoken');
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.remove('unspoken-pulse');
        // Force reflow to restart animation cleanly on repeat clicks
        void target.offsetWidth;
        target.classList.add('unspoken-pulse');
        setTimeout(() => target.focus({ preventScroll: true }), 450);
      });
    });
  }

  function init() {
    const config = window.HAPPYNESS_CONFIG;
    if (!config) return;

    renderForumDivisions(config.FORUM_DIVISIONS);
    renderClubDomains(config.CLUB_DOMAINS);
    renderLeadership(config.LEADERSHIP);
    renderFooterLinks(config.SOCIAL_LINKS);
    setupAnonymousSpotlight();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
