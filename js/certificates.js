/* =========================================================
   Certificates & training
   ---------------------------------------------------------
   Rendered into the "Certifications & training" section.

   Fields
     group    'ai' | 'software'  (add a group to CERT_GROUPS to create a new filter)
     title, issuer
     platform optional, e.g. 'Coursera'
     kind     what it is: 'Course certificate', 'Job simulation',
              'Training program', 'Hackathon training', 'Specialization'
     date     as printed on the certificate (omit if unknown)
     image    full preview in images/certificates/ (webp, personal codes removed)
     thumb    smaller version of the preview used on the card (about 640 px wide)
     verify   the issuer's own verification URL, only if it exists (shown as "Verify credential")
     link     { label, url } for another official page, e.g. a showcase or portfolio profile
     (Cards with an image get a "View certificate" button that opens the enlarged preview.)
     note     a short clarification shown on the card
   Order in the list = order on the page (most relevant first).

   To add a certificate: export it as an image, remove personal codes,
   save a ~1400 px and a ~640 px WebP in images/certificates/, then
   copy an entry below and edit it.
   ========================================================= */
window.CERT_GROUPS = [
    { id: 'all', label: 'All' },
    { id: 'ai', label: 'AI & data science' },
    { id: 'software', label: 'Software & programming' }
];

window.CERTIFICATES = [
    { group: 'ai', title: 'AI Agents and Automation', issuer: 'Qafza Tech', kind: 'Training program', date: 'October 7, 2026',
      note: '34 training hours',
      image: 'images/certificates/qafza-ai-agents-automation.webp', thumb: 'images/certificates/qafza-ai-agents-automation-thumb.webp' },
    { group: 'ai', title: 'AI Training Hackathon', issuer: 'Kanz', kind: 'Workshop completion', date: 'July 2026',
      note: 'AI Showcase Featured Project: CrowdFlow AI',
      image: 'images/certificates/kanz-ai-training-hackathon.webp', thumb: 'images/certificates/kanz-ai-training-hackathon-thumb.webp',
      link: { label: 'View AI portfolio', url: 'https://ka.nz/ai/soundoustalha' } },
    { group: 'ai', title: 'British Airways Data Science Job Simulation', issuer: 'Forage', kind: 'Job simulation', date: 'July 25, 2026',
      note: 'Virtual job simulation, not employment',
      image: 'images/certificates/forage-british-airways-data-science.webp', thumb: 'images/certificates/forage-british-airways-data-science-thumb.webp' },
    { group: 'ai', title: 'Python for Data Science & AI: Hands-On Development', issuer: 'IBM', platform: 'Coursera', kind: 'Course', date: 'July 20, 2026',
      verify: 'https://coursera.org/verify/8V3KMLWFYMYG',
      image: 'images/certificates/ibm-python-ds-ai.webp', thumb: 'images/certificates/ibm-python-ds-ai-thumb.webp' },
    { group: 'ai', title: 'AI Fundamentals', issuer: 'Google', platform: 'Coursera', kind: 'Course', date: 'July 20, 2026',
      verify: 'https://coursera.org/verify/X3H6AE7T50LD',
      image: 'images/certificates/google-ai-fundamentals.webp', thumb: 'images/certificates/google-ai-fundamentals-thumb.webp' },
    { group: 'software', title: 'Introduction to DevOps', issuer: 'IBM', platform: 'Coursera', kind: 'Course', date: 'October 31, 2026',
      verify: 'https://coursera.org/verify/03ST90FYDN2J',
      image: 'images/certificates/ibm-intro-devops.webp', thumb: 'images/certificates/ibm-intro-devops-thumb.webp' },
    { group: 'software', title: 'Programming for Everybody (Getting Started with Python)', issuer: 'University of Michigan', platform: 'Coursera', kind: 'Course', date: 'December 3, 2024',
      verify: 'https://coursera.org/verify/AGS6PP3Q83SB',
      image: 'images/certificates/umich-programming-for-everybody.webp', thumb: 'images/certificates/umich-programming-for-everybody-thumb.webp' }
];
