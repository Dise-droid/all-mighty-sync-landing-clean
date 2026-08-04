// Generates the dedicated industry SEO pages (static HTML, no server).
// Run with: node build/build.js
// Output: <repo-root>/<slug>/index.html for each entry in pages-data.js
//
// i18n: English text below is both the static (pre-JS) fallback and the
// source of truth for the "en" entry of each page's translations. BS/DE
// copy lives in each page's `translations` field in pages-data.js and gets
// injected as window.AMSYNC_PAGE_I18N, merged into the shared dictionaries
// by js/i18n.js at runtime - see the comment there for why it's split this
// way instead of duplicating hundreds of page-specific keys into that file.

const fs = require("fs");
const path = require("path");

const pages = require("./pages-data.js");
const ROOT = path.join(__dirname, "..");
const SITE_URL = "https://allmightysync.com";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderPage(page) {
  const url = `${SITE_URL}/${page.slug}`;
  const ogImage = `${SITE_URL}/images/og-image.png`;
  const k = (suffix) => `page.${page.slug}.${suffix}`;
  const t = page.translations || { bs: {}, de: {} };

  const featuresHtml = page.features
    .map(
      (f, i) => `
      <div class="role-card">
        <h3 data-i18n="${k(`feature${i + 1}.title`)}">${escapeHtml(f.title)}</h3>
        <p class="role-intro" data-i18n="${k(`feature${i + 1}.body`)}">${escapeHtml(f.body)}</p>
      </div>`
    )
    .join("\n");

  const competenciesHtml = page.competencies
    ? `
<section class="problem-section fade-section">
  <div class="container">
    <div class="section-label" data-i18n="${k("trackingLabel")}">WHAT ${escapeHtml((page.trackLabel || page.h1.split(" ")[0]).toUpperCase())} PROGRAMS TRACK</div>
    <h2 class="section-heading" data-i18n="sp.competencies.heading">Assessment categories built for this discipline</h2>
    <div class="trust-row">${page.competencies.map((c, i) => `
      <span class="trust-item" data-i18n="${k(`comp${i + 1}`)}">${escapeHtml(c)}</span>`).join("")}
    </div>
    <p class="hero-sub" style="max-width: 760px; margin-bottom: 0;" data-i18n="sp.competencies.body">These are part of All Mighty Sync's pre-built assessment library, so you're not starting from a blank spreadsheet. Every result becomes a dated record that feeds a full development portfolio - benchmark tier, progress graph and all.</p>
  </div>
</section>`
    : "";

  const portfolioHtml = page.competencies
    ? `
<section class="features-section fade-section">
  <div class="container">
    <div class="section-label" data-i18n="sp.portfolio.label">PORTFOLIO &amp; CV</div>
    <h2 class="section-heading" data-i18n="sp.portfolio.withComp.heading">A development record you can carry with you</h2>
    <p class="hero-sub" style="max-width: 760px;"><span data-i18n="sp.portfolio.withComp.body">Results are graded against age- and sex-banded benchmarks, tracked over time with automatic progress graphs, and exportable as a presentable, CV-style PDF - useful for tryouts, auditions or applications.</span> <a href="/student-portfolio/" style="color: var(--orange);" data-i18n="sp.portfolio.linkText">See the full portfolio system &rarr;</a></p>
  </div>
</section>`
    : `
<section class="features-section fade-section">
  <div class="container">
    <div class="section-label" data-i18n="sp.portfolio.label">PORTFOLIO &amp; CV</div>
    <h2 class="section-heading" data-i18n="sp.portfolio.noComp.heading">Define your own assessment categories, not somebody else's template</h2>
    <p class="hero-sub" style="max-width: 760px;"><span data-i18n="sp.portfolio.noComp.body">All Mighty Sync doesn't ship a fixed portfolio template for every discipline. Use the Custom Test Builder to define exactly what you track, and every result becomes a dated record in a benchmarked, exportable portfolio.</span> <a href="/student-portfolio/" style="color: var(--orange);" data-i18n="sp.portfolio.linkText">See the full portfolio system &rarr;</a></p>
  </div>
</section>`;

  const adminsParentsHtml = `
<section class="problem-section fade-section">
  <div class="container">
    <div class="section-label" data-i18n="sp.adminsParents.label">FOR EVERYONE INVOLVED</div>
    <h2 class="section-heading" data-i18n="sp.adminsParents.heading">Built for admins running the program and parents following along</h2>
    <div class="roles-grid">
      <div class="role-card">
        <h3 data-i18n="sp.admins.title">For admins</h3>
        <p class="role-intro" data-i18n="sp.admins.body">Attendance, scheduling, substitutions, groups and payments - run from one dashboard instead of switching between a spreadsheet, a group chat and a folder of paperwork.</p>
      </div>
      <div class="role-card">
        <h3 data-i18n="sp.parents.title">For parents</h3>
        <p class="role-intro" data-i18n="sp.parents.body">Real-time visibility into schedules, attendance and progress, with push notifications for changes - and access that starts the moment your organization sends an invitation, no separate sign-up needed.</p>
      </div>
    </div>
  </div>
</section>`;

  const healthSafetyHtml = `
<section class="features-section fade-section">
  <div class="container">
    <div class="section-label" data-i18n="sp.healthSafety.label">HEALTH &amp; SAFETY</div>
    <h2 class="section-heading" data-i18n="sp.healthSafety.heading">Medical information, encrypted and PIN-gated</h2>
    <p class="hero-sub" style="max-width: 760px; margin-bottom: 0;"><span data-i18n="sp.healthSafety.body">Allergies, emergency instructions and medical notes are encrypted end-to-end and only visible to authorized, PIN-verified users, with every access logged.</span> <a href="/health-and-safety/" style="color: var(--orange);" data-i18n="sp.healthSafety.linkText">See how health &amp; safety records work &rarr;</a></p>
  </div>
</section>`;

  const faqHtml = page.faq
    .map(
      (item, i) => `
      <div class="faq-item">
        <button class="faq-q" aria-expanded="false"><span data-i18n="${k(`faq${i + 1}.q`)}">${escapeHtml(item.q)}</span><span class="faq-icon" aria-hidden="true">+</span></button>
        <div class="faq-a"><p data-i18n="${k(`faq${i + 1}.a`)}">${escapeHtml(item.a)}</p></div>
      </div>`
    )
    .join("\n");

  const faqJsonLd = {
    "@type": "FAQPage",
    mainEntity: page.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a }
    }))
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "All Mighty Sync",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/images/icon-512.png`,
        email: "info@allmightysync.com"
      },
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url: `${url}/`,
        name: page.title,
        description: page.metaDescription,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en"
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: page.h1, item: `${url}/` }
        ]
      },
      faqJsonLd
    ]
  };

  // English entry auto-derived from the same fields used for the static
  // fallback markup, so switching back to EN after BS/DE restores exactly
  // what was server-rendered, without duplicating this copy by hand.
  const pageI18nEn = { [k("h1")]: page.h1, [k("introLabel")]: page.introLabel, [k("introBody")]: page.introBody, [k("ctaButton")]: page.ctaButton };
  page.features.forEach((f, i) => {
    pageI18nEn[k(`feature${i + 1}.title`)] = f.title;
    pageI18nEn[k(`feature${i + 1}.body`)] = f.body;
  });
  page.faq.forEach((item, i) => {
    pageI18nEn[k(`faq${i + 1}.q`)] = item.q;
    pageI18nEn[k(`faq${i + 1}.a`)] = item.a;
  });
  if (page.competencies) {
    pageI18nEn[k("trackingLabel")] = `WHAT ${(page.trackLabel || page.h1.split(" ")[0]).toUpperCase()} PROGRAMS TRACK`;
    page.competencies.forEach((c, i) => { pageI18nEn[k(`comp${i + 1}`)] = c; });
  }

  const pageI18n = { en: pageI18nEn, bs: t.bs || {}, de: t.de || {} };

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="Content-Security-Policy" content="
    default-src 'self';
    script-src 'self' https://www.googletagmanager.com;
    style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
    font-src 'self' https://fonts.gstatic.com;
    img-src 'self' data:;
    connect-src 'self' https://api.web3forms.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.google.com;
  ">

  <script src="/js/ga-config.min.js?v=1" defer></script>

  <title>${escapeHtml(page.title)}</title>
  <meta name="description" content="${escapeHtml(page.metaDescription)}" />
  <link rel="canonical" href="${url}/" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="All Mighty Sync" />
  <meta property="og:url" content="${url}/" />
  <meta property="og:title" content="${escapeHtml(page.title)}" />
  <meta property="og:description" content="${escapeHtml(page.metaDescription)}" />
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:locale" content="en_US" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(page.title)}" />
  <meta name="twitter:description" content="${escapeHtml(page.metaDescription)}" />
  <meta name="twitter:image" content="${ogImage}" />

  <meta name="theme-color" content="#E88E24" />

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link id="font-css" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" media="print">
  <noscript><link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"></noscript>

  <link rel="icon" type="image/svg+xml" href="/images/logo.svg" />
  <link rel="icon" type="image/x-icon" href="/favicon.ico" />
  <link rel="apple-touch-icon" sizes="180x180" href="/images/apple-touch-icon.png" />
  <link rel="icon" type="image/png" sizes="192x192" href="/images/icon-192.png" />
  <link rel="icon" type="image/png" sizes="512x512" href="/images/icon-512.png" />
  <link rel="manifest" href="/site.webmanifest" />

  <link rel="stylesheet" href="/css/style.css?v=28" />

  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>

<nav class="navbar">
  <div class="container">
    <a class="brand" href="/">
      <img src="/images/logo.svg" alt="All Mighty Sync" width="375" height="375" />
      <span class="brand-text">All Mighty Sync</span>
    </a>
    <div class="nav-links">
      <a href="/#features-section" data-i18n="sp.nav.features" data-track="feature_navigation_click" data-track-source="industry-page-nav">FEATURES</a>
      <a href="/#roles-section" data-i18n="sp.nav.roles" data-track="audience_navigation_click" data-track-source="industry-page-nav">ROLES</a>
      <a href="/#contact-section" data-i18n="sp.nav.contact" data-track="contact_click" data-track-source="industry-page-nav">CONTACT</a>
      <div class="lang-switcher notranslate" translate="no" role="group" aria-label="Language">
        <button type="button" class="lang-btn" data-lang="bs">BH</button>
        <button type="button" class="lang-btn" data-lang="en">EN</button>
        <button type="button" class="lang-btn" data-lang="de">DE</button>
      </div>
    </div>
  </div>
</nav>

<section class="problem-section" style="padding-top: 64px;">
  <div class="container">
    <p style="font-size: 13px; color: var(--muted); margin-bottom: 16px;"><a href="/" style="color: var(--muted);" data-i18n="sp.breadcrumb.home">Home</a> &rsaquo; ${escapeHtml(page.h1)}</p>
    <div class="section-label" data-i18n="${k("introLabel")}">${escapeHtml(page.introLabel)}</div>
    <h1 class="section-heading" data-i18n="${k("h1")}">${escapeHtml(page.h1)}</h1>
    <p class="hero-sub" style="max-width: 760px;" data-i18n="${k("introBody")}">${escapeHtml(page.introBody)}</p>
    <a href="/#contact-section" class="btn-demo" data-i18n="${k("ctaButton")}" data-track="request_demo_click" data-track-source="industry-page-intro">${escapeHtml(page.ctaButton)}</a>
  </div>
</section>

<section class="features-section fade-section" id="features-section">
  <div class="container">
    <div class="section-label" data-i18n="sp.included.label">WHAT'S INCLUDED</div>
    <h2 class="section-heading" data-i18n="sp.included.heading">Everything you need in one platform</h2>
    <div class="roles-grid">${featuresHtml}
    </div>
  </div>
</section>
${competenciesHtml}
${portfolioHtml}
${adminsParentsHtml}
${healthSafetyHtml}

<section class="faq-section fade-section" id="faq-section">
  <div class="container">
    <h2 class="section-heading" data-i18n="sp.faq.heading">FAQ's</h2>
    <div class="faq-list">${faqHtml}
    </div>
  </div>
</section>

<section class="final-cta fade-section">
  <div class="container">
    <h2 data-i18n="sp.finalCta.heading">See All Mighty Sync in action</h2>
    <p data-i18n="sp.finalCta.body">Request a demo and see how it fits your organization - no obligation, no setup required to talk it through.</p>
    <div class="cta-btns">
      <a href="/#contact-section" class="btn-primary btn-primary--cream" data-i18n="${k("ctaButton")}" data-track="request_demo_click" data-track-source="industry-page-final-cta">${escapeHtml(page.ctaButton)}</a>
    </div>
  </div>
</section>

<footer class="footer">
  <div class="container">
    <div class="footer-cols">
      <div class="footer-col footer-col--brand">
        <div class="footer-brand-row">
          <img src="/images/logo.svg" alt="All Mighty Sync" class="footer-logo" width="375" height="375" loading="lazy" />
          <span class="footer-brand-name">All Mighty Sync</span>
        </div>
        <p class="footer-tagline" data-i18n="footer.tagline">Built for extracurricular organizations. Built in Sarajevo.</p>
      </div>
      <div class="footer-col">
        <div class="footer-col-title" data-i18n="footer.col.product">Product</div>
        <ul class="footer-links">
          <li><a href="/#features-section" data-i18n="sp.footer.features">Features</a></li>
          <li><a href="/#roles-section" data-i18n="sp.footer.roles">Roles</a></li>
          <li><a href="/#get-started-section" data-i18n="sp.footer.getStarted">Get Started</a></li>
          <li><a href="/#faq-section" data-i18n="footer.faq">FAQ</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <div class="footer-col-title" data-i18n="footer.col.contact">Contact</div>
        <ul class="footer-links footer-links--plain">
          <li><a href="mailto:info@allmightysync.com">info@allmightysync.com</a></li>
          <li><a href="tel:+38761712776">+387 61 71 27 76</a></li>
          <li data-i18n="contact.locationValue">Sarajevo, Bosnia and Herzegovina</li>
        </ul>
      </div>
    </div>
    <div class="footer-industries">
      <div class="footer-col-title" data-i18n="footer.col.industries">Industries We Serve</div>
      <div class="footer-industries-list">
        <a href="/football-club-management-software/" data-i18n="sp.ind.football">Football Clubs &amp; Academies</a>
        <a href="/dance-studio-management-software/" data-i18n="sp.ind.dance">Dance Studios</a>
        <a href="/drama-school-management-software/" data-i18n="sp.ind.drama">Drama Schools</a>
        <a href="/music-school-management-software/" data-i18n="sp.ind.music">Music Schools</a>
        <a href="/martial-arts-club-management-software/" data-i18n="sp.ind.martial">Martial Arts Clubs</a>
        <a href="/language-school-management-software/" data-i18n="sp.ind.language">Language Schools</a>
        <a href="/art-school-management-software/" data-i18n="sp.ind.art">Art Schools</a>
        <a href="/coding-robotics-management-software/" data-i18n="sp.ind.coding">Coding &amp; Robotics</a>
        <a href="/basketball-club-management-software/" data-i18n="sp.ind.basketball">Basketball Clubs</a>
        <a href="/volleyball-club-management-software/" data-i18n="sp.ind.volleyball">Volleyball Clubs</a>
        <a href="/tennis-academy-management-software/" data-i18n="sp.ind.tennis">Tennis Academies</a>
        <a href="/swimming-club-management-software/" data-i18n="sp.ind.swimming">Swimming Clubs</a>
        <a href="/gymnastics-club-management-software/" data-i18n="sp.ind.gymnastics">Gymnastics Clubs</a>
        <a href="/tutoring-center-management-software/" data-i18n="sp.ind.tutoring">Tutoring Centers</a>
        <a href="/after-school-activity-management-software/" data-i18n="sp.ind.afterschool">After-School Programs</a>
        <a href="/childrens-activity-center-management-software/" data-i18n="sp.ind.childrens">Children's Activity Centers</a>
        <a href="/multi-sport-academy-management-software/" data-i18n="sp.ind.multisport">Multi-Sport Academies</a>
      </div>
    </div>
    <div class="footer-industries">
      <div class="footer-col-title" data-i18n="footer.col.platform">Platform</div>
      <div class="footer-industries-list">
        <a href="/student-portfolio/" data-i18n="sp.plat.portfolio">Student Portfolios</a>
        <a href="/health-and-safety/" data-i18n="sp.plat.healthSafety">Health &amp; Safety</a>
        <a href="/safety-and-compliance/" data-i18n="sp.plat.safetyCompliance">Safety &amp; Compliance</a>
        <a href="/messaging-and-communication/" data-i18n="sp.plat.communication">Communication</a>
        <a href="/payments-and-finance/" data-i18n="sp.plat.paymentsFinance">Payments &amp; Finance</a>
        <a href="/for-networks/" data-i18n="sp.plat.forNetworks">For Networks &amp; Franchises</a>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="footer-partners">
        <span class="partners-label" data-i18n="footer.supportedBy">Supported by</span>
        <a href="https://f787.ba/" target="_blank" rel="noopener noreferrer">
          <div class="partner-logo-dark" id="foundation-787-logo">
            <img src="/images/foundation-787-logo.svg" alt="Foundation 787" width="142" height="142" loading="lazy" />
          </div>
        </a>
        <a href="https://www.corebridge.ba/" target="_blank" rel="noopener noreferrer">
          <div class="partner-logo-dark" id="corebridge-logo">
            <img src="/images/corebridge-logo.svg" alt="Core Bridge" width="651" height="400" loading="lazy" />
          </div>
        </a>
      </div>
      <div class="footer-bottom-right">
        <span class="copyright" data-i18n="footer.copyright">&copy; 2026 All Mighty Sync. All rights reserved.</span>
        <a href="/privacy-policy/" style="font-size: 13px; color: #3D3D3D;" data-i18n="footer.privacyPolicy">Privacy Policy</a>
      </div>
    </div>
  </div>
</footer>

<div id="consent-banner" class="consent-banner" hidden>
  <div class="consent-banner-text" data-i18n-html="sp.consent.html">
    We use analytics cookies to understand how visitors use this site. See our <a href="/privacy-policy/">Privacy Policy</a>.
  </div>
  <div class="consent-banner-actions">
    <button type="button" id="consent-reject" class="consent-btn consent-btn--reject" data-i18n="sp.consent.reject">Reject</button>
    <button type="button" id="consent-accept" class="consent-btn consent-btn--accept" data-i18n="sp.consent.accept">Accept</button>
  </div>
</div>

<script src="/${page.slug}/amsync-i18n.js?v=1" defer></script>
<script src="/js/i18n.min.js?v=27" defer></script>
<script src="/js/consent.min.js?v=1" defer></script>
<script src="/js/script.min.js?v=18" defer></script>
</body>
</html>
`;

  // Page-specific translations are loaded from this same-origin file rather
  // than an inline <script> block, because the CSP's script-src is locked to
  // 'self' (no 'unsafe-inline') for XSS protection - an inline block gets
  // silently blocked by the browser instead of executing.
  const i18nJs = `window.AMSYNC_PAGE_I18N = ${JSON.stringify(pageI18n)};\n`;

  return { html, i18nJs };
}

let count = 0;
for (const page of pages) {
  const dir = path.join(ROOT, page.slug);
  fs.mkdirSync(dir, { recursive: true });
  const { html, i18nJs } = renderPage(page);
  fs.writeFileSync(path.join(dir, "index.html"), html);
  fs.writeFileSync(path.join(dir, "amsync-i18n.js"), i18nJs);
  count++;
}

console.log(`Generated ${count} pages.`);
