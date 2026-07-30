��(function () {
  if (window.matchMedia('(pointer:coarse)').matches) return;
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  (function loop() {
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(loop);
  })();
})();

const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navOverlay = document.getElementById('nav-overlay');

function closeNav() {
  navMenu.classList.remove('open');
  navOverlay.classList.remove('open');
}
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    navOverlay.classList.toggle('open');
  });
}
if (navOverlay) navOverlay.addEventListener('click', closeNav);
navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));

const projects = {
  sharenear: {
    title: 'ShareNear', year: '2026', category: 'Mobile App V% Personal Project',
    role: 'UI/UX Design, Flutter Development, Firebase Integration',
    software: 'Figma V% Flutter V% Firebase V% Dart',
    overview: 'ShareNear is a community resource sharing platform designed to make it easy for neighbours to share items, skills, and services within a local radius. The project involved end-to-end design and development � from initial wireframes and user flows to a fully functional Flutter application with real-time capabilities.',
    process: 'Started with user research and competitive analysis to understand pain points in community sharing. Built low-fidelity wireframes, iterated on UX flows, then crafted a polished visual design system before development.',
    figmaLink: '#', liveLink: 'https://sharenear-app.web.app', githubLink: '#', screens: '12+',
    image: 'sharenear.png'
  },
  agenticloop: {
    title: 'Agentic Loop', year: '2026', category: 'Dashboard V% AI Platform',
    role: 'UI/UX Design, Frontend Development',
    software: 'Figma V% ReactJS V% HTML/CSS V% Bootstrap',
    overview: 'Agentic Loop is an AI chatbot generation platform with a modern, data-rich dashboard. The project required designing an intuitive interface that makes complex AI workflows feel simple � covering chatbot builder, analytics, deployment controls, and conversation monitoring in a unified experience.',
    process: 'Designed component-first using a structured design system in Figma. Focused heavily on information architecture so users can navigate between chatbot creation, monitoring, and deployment without friction.',
    figmaLink: '#', liveLink: 'https://k-loop.in/', githubLink: '#', screens: '12+',
    image: 'agentic.png'
  },
  ecommerce: {
    title: 'Industrial E-Commerce System', year: '2025', category: 'Web Design V% Desktop App',
    role: 'UI/UX Design, Full Interface Design',
    software: 'Figma V% Adobe XD V% HTML/CSS',
    overview: 'A comprehensive desktop-based industrial e-commerce management system designed for B2B use cases. Covered the full admin experience � product management, inventory, orders, customers, analytics, and reporting � in a clean, efficient interface built for power users.',
    process: 'Mapped all 14+ screens from a sitemap first, establishing consistent navigation patterns and component reuse. Each module was designed with data density and efficiency as primary goals.',
    figmaLink: 'https://www.figma.com/proto/4Skw9c3rxmfleSd778CHQ8/freelance?page-id=0%3A1&node-id=9-6952&p=f&viewport=2935%2C-1668%2C0.25&t=PrR9XijZpdTGEKwz-1&scaling=contain&content-scaling=responsive', liveLink: '#', githubLink: '#', screens: '14+',
    image: 'pro-ducts.png'
  },
  kloop: {
    title: 'KLoop Client Interfaces', year: '2025�2026', category: 'UI/UX Design V% Professional',
    role: 'Lead Designer, Design System Maintainer',
    software: 'Figma V% Adobe Photoshop',
    overview: 'At KLoop, I designed 10+ responsive web and desktop interfaces across multiple client projects. Work spanned landing pages, dashboards, web apps, and sitemaps � all built with a focus on component reusability and developer hand-off clarity.',
    process: 'Maintained a shared design system to ensure consistency across client projects. Worked closely with developers using Figma inspect and annotated spec sheets to guarantee accurate implementation.',
    figmaLink: '#', liveLink: 'https://civilman.pro.k-loop.in/', githubLink: '#', screens: '10+',
    image: 'civil.png'
  },
  fellowfounder: {
    title: 'Fellow Founder Flutter Apps', year: '2025', category: 'Mobile App V% Internship',
    role: 'Flutter Developer � Android & iOS',
    software: 'Flutter V% Firebase V% Dart V% BLoC V% Provider',
    overview: 'During my internship at Fellow Founder, I developed and enhanced 3+ Flutter applications for Android and iOS. Integrated Firebase Authentication and Firestore for real-time data sync, and implemented both Provider and BLoC state management patterns.',
    process: 'Focused on clean architecture principles, separating UI, business logic, and data layers. Each app was optimized for performance across both platforms, with a consistent design language.',
    figmaLink: '#', liveLink: 'https://fellowfounder.ai/', githubLink: '#', screens: '3+ Apps',
    image: 'fellow.png'
  },
  shoplane: {
    title: 'ShopLane',
    year: '2026',
    category: 'Mobile App V% Personal Project',
    role: 'UI/UX Design, Flutter Development, Firebase Integration',
    software: 'Figma V% Flutter V% Firebase V% Dart V% BLoC',
    overview: 'ShopLane is a modern e-commerce mobile application that allows users to browse and purchase products across categories such as clothing, footwear, furniture, electronics, and more. The project involved designing the user interface and developing a responsive Flutter application with Firebase as the backend, delivering a seamless shopping experience.',
    process: 'Started by planning the user journey and creating wireframes for the shopping flow. Designed intuitive and visually consistent screens in Figma, then developed the frontend using Flutter with BLoC state management. Integrated Firebase for authentication, product data, and backend services to create a smooth and scalable application.',
    figmaLink: '#',
    liveLink: 'https://shoplon-2cbd5.web.app/',
    githubLink: '#',
    screens: '15+',
    image: 'shoplane.png'
  },

  personal: {
    title: 'Design Explorations', year: '2024�2026', category: 'Personal Projects',
    role: 'Solo Designer & Developer',
    software: 'Figma V% Canva V% Adobe Premiere Pro V% Photoshop',
    overview: 'A collection of personal design explorations including concept UI designs, motion and interaction experiments, branding studies, and typographic experiments. These projects serve as a creative laboratory to explore trends and develop aesthetic sensibilities.',
    process: 'No brief, no rules � just exploration. Daily UI challenges, redesign concepts, and experimental interfaces that push the boundaries of conventional product design.',
    figmaLink: 'https://www.figma.com/proto/UYz8EopBt7UgffGEK3GfGH/projects?node-id=295-1403&p=f&viewport=477%2C45%2C0.07&t=NqGtfW9cb6bwCHWi-1&scaling=scale-down&content-scaling=fixed&page-id=289%3A2681', liveLink: '#', githubLink: '#', screens: 'Ongoing',
    image: 'port.png'
  }
};

function openProject(id) {
  const p = projects[id];
  if (!p) return;
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-hero" style="background-image: url('${p.image}'); background-size: cover; background-position: center;">
      <div style="text-align:center;padding:24px;background: rgba(248, 247, 242, 0.85);backdrop-filter: blur(4px);width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;">
        <div style="font-family:var(--font-display);font-size:2rem;font-weight:500;color:var(--primary);margin-bottom:4px">${p.title}</div>
        <div style="color:var(--text-secondary);font-size:.82rem">${p.screens} screens designed</div>
      </div>
    </div>
    <div class="modal-meta-row">
      <div class="modal-pill">Year: <span>${p.year}</span></div>
      <div class="modal-pill">Category: <span>${p.category}</span></div>
      <div class="modal-pill">Role: <span>${p.role}</span></div>
    </div>
    <div class="modal-section-title">Software Used</div>
    <p class="modal-text" style="margin-bottom:16px">${p.software}</p>
    <div class="modal-section-title">Project Overview</div>
    <p class="modal-text">${p.overview}</p>
    <div class="modal-section-title">Process</div>
    <p class="modal-text" style="margin-bottom:28px">${p.process}</p>
    <div class="modal-section-title">Project Links</div>
    <div class="modal-links">
      <a href="${p.figmaLink}" target="_blank" rel="noopener" class="modal-link figma">
        <svg width="14" height="14" viewBox="0 0 38 57" fill="currentColor"><path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0z"/><path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></svg>
        Figma
      </a>
      <a href="${p.liveLink}" target="_blank" rel="noopener" class="modal-link live">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        Live Demo
      </a>
      <a href="${p.githubLink}" target="_blank" rel="noopener" class="modal-link github">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
        GitHub
      </a>
    </div>
  `;
  document.getElementById('projectModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProject() {
  document.getElementById('projectModal').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('projectModal').addEventListener('click', function (e) {
  if (e.target === this) closeProject();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeProject();
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.06 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

