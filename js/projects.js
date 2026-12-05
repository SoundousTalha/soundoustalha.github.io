/* =========================================================
   Project data
   ---------------------------------------------------------
   Every project on the site is rendered from this list:
   the featured cards, the searchable collection, the
   case-study dialogs, the course links and the skill links.

   To add a project, copy an entry and edit it. Leave out
   any field you don't have; empty sections are not shown.

   Fields
     id          unique, lowercase, used in links (#project-<id>)
     title
     icon        cover icon when there is no screenshot: crowd, travel, leaf
                 (otherwise the first category's icon)
     show        true → shown in the Projects section. Projects without it
                 stay here, hidden, until you want to publish them
     categories  any of: ai, software, programming, databases,
                 cybersecurity, networks, research
     status      'completed' | 'in-progress' | 'prototype'
     kind        e.g. 'Personal project', 'Course project'
     course      { code, name }  (code may be omitted)
     period      semester or year
     subtitle    optional official subtitle, shown under the title
     recognition optional award or recognition, shown on the card and in the case study
     summary     one or two sentences
     problem     the problem addressed
     features / featuresLabel, concepts, tech
     skills      keys of skills in the Skills section that this
                 project genuinely uses (see data-skill in index.html)
     implementation, contributions (arrays of sentences)
     team        how the project was done (credit collaborators)
     images      [{ src, alt, caption }]
     cover       image shown on the card
     links       [{ label, url }]
     showcaseTitle  full title used on an external showcase page
     note        a caveat shown at the end of the case study
   ========================================================= */
window.PROJECTS = [
    {
        id: 'threatlens',
        show: true,
        title: 'ThreatLens',
        featured: true,
        categories: ['ai', 'cybersecurity', 'software'],
        status: 'completed',
        kind: 'Personal project',
        period: '2026',
        summary: 'An AI-powered security dashboard that flags anomalous login activity with an Isolation Forest model and helps an analyst investigate each alert.',
        problem: 'Security analysts face far more login events than they can review by hand. ThreatLens ranks events by how unusual they are, so attention goes to the few that stand out, while leaving the final judgement to a person.',
        features: [
            'Security overview with login attempts, failed logins, flagged anomalies, an activity timeline, score distribution, hourly activity and alert severity.',
            'Investigation view for any event: risk percentile, raw model score, possible contributing factors and the user\'s normal behaviour.',
            'Triage workflow in which an analyst marks an alert as under review, a confirmed attack or a false positive. The model alone never labels anything an attack.',
            'Scenario Lab that injects new events (unusual hour, repeated failures, impossible travel, credential stuffing, new device abroad) and scores them live with the already-trained model.',
            'Event explorer with full-text search, filters and pagination, plus a model card describing features, parameters and caveats.'
        ],
        tech: ['Python', 'FastAPI', 'scikit-learn', 'Isolation Forest', 'pandas', 'NumPy', 'React', 'TypeScript', 'Recharts', 'REST API', 'pytest'],
        skills: ['python', 'fastapi', 'react', 'rest', 'ml', 'anomaly', 'iforest', 'pandas', 'numpy', 'dataviz', 'git', 'github'],
        implementation: [
            'Isolation Forest with 300 trees trained on nine behavioural features computed from 1,881 synthetic login records, such as distance from a user\'s usual login hour, failed attempts in the past hour, implied travel speed and new devices or IP addresses.',
            'Events with a negative decision score are flagged; severity comes from the event\'s risk percentile among training scores.',
            'FastAPI back end exposing a REST API for summaries, events, triage, scenario simulation and the model card; React and TypeScript front end with Recharts visualisations.',
            'Seventeen automated back-end tests (pytest) cover dataset reproducibility, scoring consistency, explanations, the triage workflow and scenario injection.'
        ],
        images: [
            { src: 'images/projects/threatlens/overview.webp', alt: 'ThreatLens security overview dashboard with login timeline, alert severity chart and recent alerts', caption: 'Security overview' },
            { src: 'images/projects/threatlens/investigation.webp', alt: 'ThreatLens investigation view for a single flagged login event', caption: 'Investigating a flagged event' },
            { src: 'images/projects/threatlens/scenario-lab.webp', alt: 'ThreatLens Scenario Lab with buttons to inject simulated login scenarios', caption: 'Scenario Lab' },
            { src: 'images/projects/threatlens/events.webp', alt: 'ThreatLens event explorer table with search and filters', caption: 'Event explorer' },
            { src: 'images/projects/threatlens/model.webp', alt: 'ThreatLens model card listing features and parameters', caption: 'Model card' }
        ],
        cover: { src: 'images/projects/threatlens/cover.webp', alt: 'ThreatLens security overview dashboard' },
        links: [{ label: 'View code on GitHub', url: 'https://github.com/SoundousTalha/ThreatLens' }],
        note: 'All data is synthetic: anonymised user IDs and IP addresses from reserved documentation ranges. The model flags rare behaviour, not proven attacks.'
    },
    {
        id: 'crowdflow',
        show: true,
        icon: 'crowd',
        title: 'CrowdFlow AI',
        subtitle: 'Predictive Computer Vision for Smart Infrastructure',
        recognition: 'AI Showcase Featured Project, July 2026',
        featured: true,
        categories: ['ai'],
        status: 'prototype',
        kind: 'Hackathon project, Kanz AI Training Hackathon',
        period: 'July 2026',
        cover: { src: 'images/projects/crowdflow/cover.webp', alt: 'CrowdFlow AI concept: a stadium control room showing the CrowdFlow AI welcome screen with crowd heat maps on side screens', position: 'center' },
        images: [
            { src: 'images/projects/crowdflow/cover.webp', alt: 'CrowdFlow AI concept visual: control room with the CrowdFlow AI welcome screen', caption: 'Concept visual: the CrowdFlow AI welcome screen' },
            { src: 'images/projects/crowdflow/stadiums-interface.webp', alt: 'CrowdFlow AI prototype: Stadiums Interface listing monitored stadiums with live status', caption: 'Prototype interface: stadium directory' }
        ],
        summary: 'A smart crowd-management concept for stadiums and large events that combines crowd monitoring, prediction and guidance for visitors.',
        problem: 'Congestion at stadiums and large-scale events creates delays and safety risks. CrowdFlow AI explores how AI could help organisers see congestion building and guide people along better routes.',
        featuresLabel: 'Concept features',
        features: [
            'Crowd congestion monitoring with real-time-style visualisations.',
            'Predictive analytics to anticipate congestion.',
            'Route recommendations and alerts for visitors and organisers.',
            'Computer-vision concepts for estimating crowd conditions.',
            'Bilingual interface.'
        ],
        tech: ['Computer vision concepts', 'Predictive analytics', 'AI prototyping'],
        skills: ['prototyping'],
        links: [{ label: 'View on the Kanz AI showcase', url: 'https://ka.nz/ai/soundoustalha' }],
        note: 'CrowdFlow AI is a hackathon concept and prototype, not a deployed production system.'
    },
    {
        id: 'tripwise',
        show: true,
        icon: 'travel',
        title: 'TripWise',
        subtitle: 'Travel Planning Platform',
        featured: true,
        categories: ['software', 'databases'],
        status: 'completed',
        kind: 'Academic team project',
        course: { code: 'CS2111', name: 'Web Application Development' },
        period: 'Fall 2025',
        cover: { src: 'images/projects/tripwise/cover.webp', alt: 'TripWise on a laptop and a phone: the itinerary planner and the mobile home page', position: 'center' },
        images: [
            { src: 'images/projects/tripwise/cover.webp', alt: 'TripWise shown on a laptop and a phone', caption: 'Desktop itinerary planner and mobile home page' },
            { src: 'images/projects/tripwise/itinerary-planner.webp', alt: 'TripWise itinerary planner with scheduled activities and the next-activity countdown', caption: 'Itinerary planner with the next-activity countdown' },
            { src: 'images/projects/tripwise/budget-tracking.webp', alt: 'TripWise budget summary with four budget categories, total and remaining balance', caption: 'Budget tracking across four categories' },
            { src: 'images/projects/tripwise/destination-discovery.webp', alt: 'TripWise destination page with curated destinations and Book Now buttons', caption: 'Destination discovery with one-click booking' },
            { src: 'images/projects/tripwise/photo-gallery.webp', alt: 'TripWise travel inspiration photo gallery', caption: 'Travel inspiration gallery' },
            { src: 'images/projects/tripwise/mobile-views.webp', alt: 'Three TripWise screens on phones: home, itineraries and destinations', caption: 'Responsive mobile layouts' }
        ],
        summary: 'A full-stack travel planning platform for creating trips, managing itineraries, discovering destinations and tracking budgets.',
        features: [
            'Registration and login with validation, session-based authentication, bcrypt password hashing and user and admin roles.',
            'Trip management: create, edit and delete trips with destinations and dates.',
            'Itinerary planner: activities scheduled by date and time with costs, plus a countdown to the next activity.',
            'Budget tracking in four categories (activities, accommodation, food and transport) with real-time totals and remaining balance.',
            'Destination discovery: curated destinations with one-click booking into the itinerary, and custom trip creation.',
            'Photo gallery organised by category, with hover effects.',
            'Responsive layouts with mobile navigation.'
        ],
        implementation: [
            'PHP back end with RESTful API endpoints called through AJAX for login, registration, saving, loading and deleting trips.',
            'MySQL database with three normalised tables (users, trips and activities) and two relationships; trip budgets are stored as JSON.',
            'Prepared statements, ownership checks on all data access, and validation on both the client and the server.',
            'Debounced API calls keep budget changes saved in real time without page reloads.'
        ],
        team: 'Developed as a team of three students for the Web Application Development course.',
        tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'AJAX', 'REST APIs'],
        concepts: ['Full-stack development', 'Database normalisation', 'Responsive web design', 'Secure authentication', 'CRUD operations'],
        note: 'Screenshots are from a local run of the application with sample trip data.',
        skills: ['javascript', 'php', 'sql', 'html', 'css', 'ajax', 'rest', 'responsive', 'mysql']
    },
    {
        id: 'gogreen',
        show: true,
        icon: 'leaf',
        title: 'GoGreen',
        subtitle: 'A Smart Waste Disposal Guidance App with Gamified Rewards',
        categories: ['software'],
        status: 'in-progress',
        kind: 'Academic team project',
        course: { code: 'CS3151', name: 'Software Engineering' },
        period: 'Fall 2026',
        cover: { src: 'images/projects/gogreen/cover.webp', alt: 'GoGreen prototype on three phones: home, disposal guidance and rewards catalogue', position: 'center' },
        images: [
            { src: 'images/projects/gogreen/cover.webp', alt: 'GoGreen prototype screens: home, disposal guidance and rewards', caption: 'Prototype: home, disposal guidance and rewards' },
            { src: 'images/projects/gogreen/prototype-overview.webp', alt: 'GoGreen prototype with the mobile app beside the web portal', caption: 'Mobile app and web portal sharing one demonstration state' },
            { src: 'images/projects/gogreen/map-qr-voucher.webp', alt: 'GoGreen prototype screens: drop-off map, disposal QR and voucher', caption: 'Drop-off map, disposal QR and voucher (demo codes)' },
            { src: 'images/projects/gogreen/arabic-rtl.webp', alt: 'GoGreen prototype in Arabic with right-to-left layout', caption: 'Arabic right-to-left interface' },
            { src: 'images/projects/gogreen/dropoff-verification.webp', alt: 'GoGreen web portal drop-off verification screen showing an accepted record', caption: 'Portal: drop-off verification' },
            { src: 'images/projects/gogreen/partner-reports.webp', alt: 'GoGreen web portal partner reports with aggregated demo figures', caption: 'Portal: partner reports (illustrative demo values)' }
        ],
        summary: 'A smart waste-disposal guidance app with gamified rewards, designed to help residents of Saudi cities find out how and where to dispose of everyday items.',
        problem: 'Residents of Saudi cities lack quick, item-specific and local guidance on how and where to dispose of household waste. Existing apps offer either broad guidance or rewards for a narrow set of materials, but not both.',
        featuresLabel: 'Proposed Release 1 features (shown in the prototype, not yet built)',
        features: [
            'Item search and category browsing with step-by-step disposal guidance.',
            'Drop-off map showing nearby locations that accept the item.',
            'Points for partner-verified disposals through a single-use disposal QR.',
            'Progress, levels and badges.',
            'Voucher redemption with in-store validation.',
            'Arabic (right-to-left) and English throughout.',
            'Web portal for drop-off verification, store validation, partner offers and reports, and content administration.'
        ],
        implementation: [
            'Software Requirements Specification (PRE-FINAL v4.1): problem definition, requirements, nine use cases with testing criteria, architecture, detailed design and UI/UX.',
            'Proposed architecture: a mobile app and web portal calling a REST API (modular monolith) backed by PostgreSQL with PostGIS.',
            'Interactive prototype: one page that simulates the mobile app beside the web portal, using fictional demonstration data.',
            'Automated walkthrough of the prototype in English and Arabic with Playwright.'
        ],
        tech: ['Requirements engineering', 'Use case modeling', 'System architecture', 'UML', 'Interactive prototyping'],
        skills: ['requirements', 'usecases', 'architecture', 'documentation', 'uml'],
        contributions: [
            'Use cases and requirements-related work.',
            'System architecture.',
            'Software engineering documentation.',
            'Project presentations.'
        ],
        team: 'Developed by a team of three students; all members contributed jointly to every section of the SRS.',
        note: 'The prototype shows intended behaviour with fictional demonstration data. It is not a GoGreen build: no real partner, SMS, map or verification service is connected.'
    },
    {
        id: 'atm',
        title: 'ATM System',
        categories: ['programming'],
        status: 'completed',
        kind: 'Course project',
        course: { code: 'CS2132', name: 'Object-Oriented Programming' },
        summary: 'A Java ATM simulation that demonstrates the core principles of object-oriented programming.',
        features: [
            'User and administrator authentication.',
            'Balance inquiries, deposits and withdrawals.',
            'Transaction history and account management.',
            'Account lockout after repeated failed login attempts.',
            'File-based persistent storage.'
        ],
        concepts: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction', 'File handling'],
        tech: ['Java'],
        skills: ['java', 'oop']
    },
    {
        id: 'bank',
        title: 'Simple Bank Account Management System',
        categories: ['programming'],
        status: 'completed',
        kind: 'Course project',
        course: { code: 'CS1131', name: 'Advanced Programming / C++ Programming Fundamentals' },
        period: 'Spring 2025',
        summary: 'A console-based banking application written in C++.',
        features: [
            'Account creation and account information management.',
            'Deposits, withdrawals and balance checks.',
            'Input validation.',
            'Persistent file storage.'
        ],
        concepts: ['Arrays', 'Functions', 'Loops and conditionals', 'File handling'],
        tech: ['C++'],
        skills: ['cpp']
    },
    {
        id: 'rpn',
        title: 'Postfix (RPN) Expression Evaluator',
        categories: ['programming'],
        status: 'completed',
        kind: 'Course project',
        course: { code: 'CS2011', name: 'Data Structures and Algorithms' },
        summary: 'A C++ application that evaluates Reverse Polish Notation expressions using custom array-based stacks and queues.',
        features: [
            'Evaluation of postfix arithmetic expressions.',
            'Custom array-based stack and queue implementations.',
            'Error handling for invalid expressions.',
            'Test cases and complexity analysis.'
        ],
        tech: ['C++'],
        skills: ['cpp', 'dsa']
    },
    {
        id: 'events',
        title: 'Event Management System',
        categories: ['databases'],
        status: 'completed',
        kind: 'Course project',
        course: { code: 'CS2071', name: 'Database Systems' },
        summary: 'A relational database that organises events, participants, organisers, venues, staff and ticketing.',
        concepts: ['Relational database design', 'Entity-relationship diagrams', 'Normalisation', 'CRUD operations', 'Data integrity'],
        tech: ['SQL'],
        skills: ['sql', 'rdb', 'normalization', 'er', 'crud']
    },
    {
        id: 'arm',
        title: 'The Rise of ARM Architecture in Modern Computing',
        categories: ['research'],
        status: 'completed',
        kind: 'Academic research project',
        course: { code: 'CS1021', name: 'Computer Architecture and Organization' },
        period: 'Fall 2025',
        summary: 'A research project on the evolution of ARM architecture: RISC design principles, energy efficiency, scalability, applications and challenges.',
        concepts: ['RISC design principles', 'Energy efficiency', 'Scalability', 'Applications and challenges'],
        note: 'An academic research project, not an implemented software system.'
    },
    {
        id: 'emotional-ai',
        title: 'Robotics and Emotional AI',
        categories: ['research', 'ai'],
        status: 'completed',
        kind: 'Academic literature review',
        course: { code: 'GETH121', name: 'Technical Ethics' },
        summary: 'A literature review examining the ethical implications of emotionally responsive robots and artificial intelligence.',
        concepts: ['Human–robot interaction', 'Emotional AI', 'Privacy', 'Human autonomy', 'Emotional dependency', 'Responsible AI', 'Ethical frameworks'],
        note: 'An academic literature review and research project, not a published paper.'
    }
];

window.PROJECT_CATEGORIES = {
    ai: 'Artificial Intelligence',
    software: 'Software Development',
    programming: 'Programming',
    databases: 'Databases',
    cybersecurity: 'Cybersecurity',
    networks: 'Computer Networks',
    research: 'Academic Research'
};

window.PROJECT_STATUS = {
    'completed': 'Completed',
    'in-progress': 'In progress',
    'prototype': 'Hackathon prototype'
};
