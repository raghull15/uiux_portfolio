const EMAILJS_PUBLIC_KEY = '-cawejxZaLoIR7jlN';
const EMAILJS_SERVICE_ID = 'service_sryb28h';
const EMAILJS_TEMPLATE_ID = 'template_6tyy85g';

if (typeof emailjs !== 'undefined') {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

const projects = {
  sharenear: {
    title: 'ShareNear',
    year: '2026',
    category: 'Mobile App • Personal Project',
    role: 'UI/UX Design, Flutter Development, Firebase Integration',
    software: 'Figma • Flutter • Firebase • Dart',
    overview: 'ShareNear is a community resource sharing platform designed to make it easy for neighbours to share items, skills, and services within a local radius. The project involved end-to-end design and development from initial wireframes and user flows to a fully functional Flutter application with real-time capabilities.',
    process: 'Started with user research and competitive analysis to understand pain points in community sharing. Built low-fidelity wireframes, iterated on UX flows, then crafted a polished visual design system before development.',
    figmaLink: '#',
    liveLink: 'https://sharenear-app.web.app',
    githubLink: '#',
    screens: '12+',
    image: 'sharenear.png'
  },
  agenticloop: {
    title: 'Agentic Loop',
    year: '2026',
    category: 'Dashboard • AI Platform',
    role: 'UI/UX Design, Frontend Development',
    software: 'Figma • ReactJS • HTML/CSS • Bootstrap',
    overview: 'Agentic Loop is an AI chatbot generation platform with a modern, data-rich dashboard. The project required designing an intuitive interface that makes complex AI workflows feel simple covering chatbot builder, analytics, deployment controls, and conversation monitoring in a unified experience.',
    process: 'Designed component-first using a structured design system in Figma. Focused heavily on information architecture so users can navigate between chatbot creation, monitoring, and deployment without friction.',
    figmaLink: '#',
    liveLink: 'https://k-loop.in/',
    githubLink: '#',
    screens: '12+',
    image: 'agentic.png'
  },
  ecommerce: {
    title: 'Industrial E-Commerce System',
    year: '2025',
    category: 'Web Design • Desktop App',
    role: 'UI/UX Design, Full Interface Design',
    software: 'Figma • Adobe XD • HTML/CSS',
    overview: 'A comprehensive desktop-based industrial e-commerce management system designed for B2B use cases. Covered the full admin experience product management, inventory, orders, customers, analytics, and reporting in a clean, efficient interface built for power users.',
    process: 'Mapped all 14+ screens from a sitemap first, establishing consistent navigation patterns and component reuse. Each module was designed with data density and efficiency as primary goals.',
    figmaLink: 'https://www.figma.com/proto/4Skw9c3rxmfleSd778CHQ8/freelance?page-id=0%3A1&node-id=9-6952&p=f&viewport=2935%2C-1668%2C0.25&t=PrR9XijZpdTGEKwz-1&scaling=contain&content-scaling=responsive',
    liveLink: '#',
    githubLink: '#',
    screens: '14+',
    image: 'pro-ducts.png'
  },
  moi: {
    title: 'MOI – Digital Gift & Event Platform',
    year: '2026',
    category: 'Mobile App • Web Platform',
    role: 'UI/UX Design, Product Design, User Research',
    software: 'Figma • FigJam • Adobe Photoshop',
    overview: 'MOI is a modern digital gifting platform that simplifies traditional cash gifting and gift purchasing for weddings, birthdays, baby showers, housewarmings, and other celebrations. The platform enables users to send digital gifts or money securely, discover nearby gift stores, purchase curated gifts, manage event invitations, and track contributions through a seamless, user-centered experience.',
    process: 'Designed the complete product experience starting with user research, personas, and user flows. Created information architecture, wireframes, reusable design components, design system, interactive prototypes, and responsive interfaces. Focused on reducing user friction, improving gifting workflows, integrating location-based gift discovery, and delivering an intuitive experience for guests, hosts, and shop owners.',
    figmaLink: 'https://www.figma.com/proto/7Fk1k0VI84EAZklefDARwO/Untitled?page-id=10%3A184&node-id=51-331&p=f&viewport=-396%2C310%2C0.25&t=8wnh3um3pj9HljRf-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=51%3A351',
    liveLink: '#',
    githubLink: '#',
    screens: '40+',
    image: 'moi.png'
  },
  kloop: {
    title: 'KLoop Client Interfaces',
    year: '2025–2026',
    category: 'UI/UX Design • Professional',
    role: 'Lead Designer, Design System Maintainer',
    software: 'Figma • Adobe Photoshop',
    overview: 'At KLoop, I designed 10+ responsive web and desktop interfaces across multiple client projects. Work spanned landing pages, dashboards, web apps, and sitemaps all built with a focus on component reusability and developer hand-off clarity.',
    process: 'Maintained a shared design system to ensure consistency across client projects. Worked closely with developers using Figma inspect and annotated spec sheets to guarantee accurate implementation.',
    figmaLink: '#',
    liveLink: 'https://civilman.pro.k-loop.in/',
    githubLink: '#',
    screens: '10+',
    image: 'civil.png'
  },
  shoplane: {
    title: 'ShopLane',
    year: '2026',
    category: 'Mobile App • Personal Project',
    role: 'UI/UX Design, Flutter Development, Firebase Integration',
    software: 'Figma • Flutter • Firebase • Dart • BLoC',
    overview: 'ShopLane is a modern e-commerce mobile application that allows users to browse and purchase products across categories such as clothing, footwear, furniture, electronics, and more.',
    process: 'Started by planning the user journey and creating wireframes for the shopping flow. Designed intuitive screens in Figma, then developed the frontend using Flutter with BLoC state management.',
    figmaLink: '#',
    liveLink: 'https://shoplon-2cbd5.web.app/',
    githubLink: '#',
    screens: '15+',
    image: 'shoplane.png'
  }
};

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

function openProject(id) {
  const p = projects[id];
  if (!p) return;
  const modalContent = document.getElementById('modalContent');
  modalContent.innerHTML = `
    <div style="background-image: url('${p.image}'); background-size: cover; background-position: center; height: 200px; border-radius: 16px; margin-bottom: 20px; display: flex; align-items: flex-end; padding: 16px;">
      <div style="background: rgba(12, 12, 12, 0.85); backdrop-filter: blur(8px); padding: 10px 16px; border-radius: 10px; border: 1px solid rgba(215,226,234,0.2);">
        <h3 style="font-size: 1.25rem; font-weight: 700; color: #D7E2EA;">${p.title}</h3>
        <p style="font-size: 0.8rem; color: #8E9DA8;">${p.screens} screens designed</p>
      </div>
    </div>
    <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px;">
      <span style="border: 1px solid #D7E2EA; padding: 3px 10px; border-radius: 999px; font-size: 0.75rem;">Year: ${p.year}</span>
      <span style="border: 1px solid #D7E2EA; padding: 3px 10px; border-radius: 999px; font-size: 0.75rem;">Category: ${p.category}</span>
    </div>
    <h4 style="font-size: 0.9rem; color: #8E9DA8; text-transform: uppercase; margin-top: 14px;">Software Used</h4>
    <p style="color: #D7E2EA; margin-bottom: 14px; font-size: 0.9rem;">${p.software}</p>
    <h4 style="font-size: 0.9rem; color: #8E9DA8; text-transform: uppercase; margin-top: 14px;">Overview</h4>
    <p style="color: rgba(215,226,234,0.8); line-height: 1.5; margin-bottom: 14px; font-size: 0.88rem;">${p.overview}</p>
    <h4 style="font-size: 0.9rem; color: #8E9DA8; text-transform: uppercase; margin-top: 14px;">Process</h4>
    <p style="color: rgba(215,226,234,0.8); line-height: 1.5; margin-bottom: 20px; font-size: 0.88rem;">${p.process}</p>
    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
      ${p.liveLink && p.liveLink !== '#' ? `<a href="${p.liveLink}" target="_blank" class="btn-ghost" style="font-size:0.75rem; padding: 6px 16px;">View Live Project</a>` : ''}
      ${p.figmaLink && p.figmaLink !== '#' ? `<a href="${p.figmaLink}" target="_blank" class="btn-ghost" style="font-size:0.75rem; padding: 6px 16px;">View Figma Prototype</a>` : ''}
    </div>
  `;
  document.getElementById('projectModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function openContact(e) {
  if (e) e.preventDefault();
  const modalContent = document.getElementById('modalContent');
  modalContent.innerHTML = `
    <div style="text-align: left; padding: 10px 5px;">
      <h3 style="font-size: 1.8rem; font-weight: 800; color: #D7E2EA; margin-bottom: 6px; text-align: center;">GET IN TOUCH</h3>
      <p style="font-size: 0.9rem; color: #8E9DA8; margin-bottom: 20px; text-align: center;">Have a project, idea, or role in mind? Send a message directly.</p>
      
      <form id="contactForm" onsubmit="submitContactForm(event)" style="display: flex; flex-direction: column; gap: 14px; margin-bottom: 20px;">
        <div>
          <label style="display: block; font-size: 0.75rem; color: #8E9DA8; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 6px;">Your Name</label>
          <input type="text" name="from_name" required placeholder="Dhanush Kumar" style="width: 100%; padding: 12px 14px; background: #141414; border: 1px solid rgba(215,226,234,0.18); border-radius: 10px; color: #FFFFFF; font-family: inherit; font-size: 0.9rem; outline: none;">
        </div>

        <div>
          <label style="display: block; font-size: 0.75rem; color: #8E9DA8; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 6px;">Your Email</label>
          <input type="email" name="from_email" required placeholder="Dhanush@example.com" style="width: 100%; padding: 12px 14px; background: #141414; border: 1px solid rgba(215,226,234,0.18); border-radius: 10px; color: #FFFFFF; font-family: inherit; font-size: 0.9rem; outline: none;">
        </div>

        <div>
          <label style="display: block; font-size: 0.75rem; color: #8E9DA8; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 6px;">Message</label>
          <textarea name="message" required rows="4" placeholder="Tell me about your project or inquiry..." style="width: 100%; padding: 12px 14px; background: #141414; border: 1px solid rgba(215,226,234,0.18); border-radius: 10px; color: #FFFFFF; font-family: inherit; font-size: 0.9rem; resize: vertical; outline: none;"></textarea>
        </div>

        <div id="formToast" style="display: none; font-size: 0.85rem; font-weight: 600; padding: 10px; border-radius: 8px; background: rgba(20,20,20,0.8); text-align: center;"></div>

        <button type="submit" id="submitBtn" class="btn-contact" style="width: 100%; justify-content: center; padding: 14px; font-size: 0.9rem; cursor: pointer; border: none; font-weight: 700;">Send Message 🚀</button>
      </form>

      <div style="border-top: 1px solid rgba(215, 226, 234, 0.12); padding-top: 16px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
        <div style="font-size: 0.82rem; color: #8E9DA8;">
          Or copy email: <strong style="color: #D7E2EA;">dhanushkumarr1508@gmail.com</strong>
        </div>
        <button onclick="copyEmail()" class="btn-ghost" id="copyEmailBtn" style="font-size: 0.75rem; padding: 6px 14px;">Copy Email 📋</button>
      </div>
    </div>
  `;
  document.getElementById('projectModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

async function submitContactForm(e) {
  e.preventDefault();
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formToast = document.getElementById('formToast');
  if (!form) return;

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending... ⏳';
  formToast.style.display = 'none';

  try {
    if (typeof emailjs === 'undefined') {
      emailjs.init(EMAILJS_PUBLIC_KEY);
    }
    await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
    formToast.textContent = "Message sent successfully! I'll get back to you soon. ✓";
    formToast.style.color = "#0ACF83";
    formToast.style.display = "block";
    submitBtn.textContent = "Sent! ✓";
    form.reset();
    setTimeout(() => {
      submitBtn.textContent = "Send Message 🚀";
      submitBtn.disabled = false;
    }, 4000);
  } catch (err) {
    console.error('EmailJS Error:', err);
    formToast.textContent = "Sending failed. Opening email client fallback...";
    formToast.style.color = "#FF4D4D";
    formToast.style.display = "block";

    const nameVal = form.querySelector('[name="from_name"]')?.value || '';
    const msgVal = form.querySelector('[name="message"]')?.value || '';
    window.location.href = `mailto:dhanushkumarr1508@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(nameVal)}&body=${encodeURIComponent(msgVal)}`;

    submitBtn.textContent = "Send Message 🚀";
    submitBtn.disabled = false;
  }
}

function copyEmail() {
  navigator.clipboard.writeText('dhanushkumarr1508@gmail.com').then(() => {
    const btn = document.getElementById('copyEmailBtn');
    if (btn) {
      btn.textContent = 'Copied! ✓';
      btn.style.borderColor = '#0ACF83';
      btn.style.color = '#0ACF83';
      setTimeout(() => {
        btn.textContent = 'Copy Email 📋';
        btn.style.borderColor = '#D7E2EA';
        btn.style.color = '#D7E2EA';
      }, 2500);
    }
  }).catch(() => {
    window.location.href = 'mailto:dhanushkumarr1508@gmail.com';
  });
}

function closeProject() {
  document.getElementById('projectModal').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('projectModal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('projectModal')) closeProject();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeProject();
});

if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.magnet-btn, #heroPortrait').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate3d(${x * 0.25}px, ${y * 0.25}px, 0)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate3d(0, 0, 0)';
    });
  });
}

const aboutBioText = "I am a passionate UI/UX Designer, Creative Developer, and Flutter Specialist based in Chennai, India. Currently completing my Master of Computer Applications (MCA) at D.D.G.D. Vaishnav College (CGPA 8.4), I specialize in transforming complex user requirements into intuitive, elegant digital products. From responsive web interfaces to cross-platform mobile applications, I combine human-centered design thinking with clean frontend code to build digital experiences that look striking and perform effortlessly.";

const aboutContainer = document.getElementById('aboutText');
if (aboutContainer) {
  aboutBioText.split('').forEach((char) => {
    const span = document.createElement('span');
    span.className = 'char-span';
    span.textContent = char;
    aboutContainer.appendChild(span);
  });

  const chars = aboutContainer.querySelectorAll('.char-span');
  window.addEventListener('scroll', () => {
    const rect = aboutContainer.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    if (rect.top < windowHeight && rect.bottom > 0) {
      const total = chars.length;
      const progress = Math.min(Math.max((windowHeight * 0.8 - rect.top) / (windowHeight * 0.6), 0), 1);
      const revealedCount = Math.floor(progress * total);
      chars.forEach((char, index) => {
        if (index < revealedCount) {
          char.classList.add('revealed');
        } else {
          char.classList.remove('revealed');
        }
      });
    }
  });
}

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const row1 = document.getElementById('marqueeRow1');
  const row2 = document.getElementById('marqueeRow2');
  if (row1 && row2) {
    row1.style.transform = `translateX(${-scrolled * 0.3}px)`;
    row2.style.transform = `translateX(${(scrolled * 0.3) - 200}px)`;
  }

  if (window.innerWidth >= 768) {
    const cardContainers = document.querySelectorAll('.project-card-container');
    cardContainers.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      if (rect.top <= (80 + index * 30)) {
        const scale = 1 - (cardContainers.length - 1 - index) * 0.03;
        card.querySelector('.project-card-inner').style.transform = `scale(${scale})`;
      } else {
        card.querySelector('.project-card-inner').style.transform = `scale(1)`;
      }
    });
  }
});

const fadeElements = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

fadeElements.forEach((el) => observer.observe(el));
