��*,*::before,*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --bg: #F8F7F2;
  --bg-secondary: #F1EFEA;
  --surface: #E9E7E0;
  --border: #DFDCD4;
  --primary: #1C3524;
  --primary-rgb: 28, 53, 36;
  --accent: #3A6045;
  --accent-light: #E5EDE8;
  --rose: #A36B6B;
  --text: #1E221F;
  --text-secondary: #58605A;
  --text-dim: #8B948E;
  --radius: 0px;
  --radius-sm: 0px;
  --radius-lg: 0px;
  --font-display: 'Cormorant Garamond', serif;
  --font-h: 'Space Grotesk', system-ui, sans-serif;
  --font-b: 'Inter', system-ui, sans-serif;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --max-w: 1100px;
}

html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-b);
  font-size: 16px;
  line-height: 1.6;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  letter-spacing: -0.01em;
}

:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 3px;
  border-radius: 2px;
}

::selection {
  background: var(--primary);
  color: var(--bg);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: var(--bg);
}
::-webkit-scrollbar-thumb {
  background: var(--accent);
}

.max-w {
  max-width: var(--max-w);
  margin: 0 auto;
  width: 100%;
  padding: 0 24px;
}

.reveal {
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.8s var(--ease), transform 0.8s var(--ease);
}

.reveal.visible {
  opacity: 1;
  transform: none;
}

@media (pointer: fine) {
  body {
    cursor: none;
  }
  .cursor-dot {
    position: fixed;
    width: 6px;
    height: 6px;
    background: var(--primary);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: width 0.2s, height 0.2s, background 0.2s;
  }
  .cursor-ring {
    position: fixed;
    width: 28px;
    height: 28px;
    border: 1px solid rgba(28, 53, 36, 0.25);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    transform: translate(-50%, -50%);
    transition: width 0.25s, height 0.25s, border-color 0.2s;
  }
  a:hover ~ .cursor-dot, button:hover ~ .cursor-dot {
    width: 10px;
    height: 10px;
    background: var(--accent);
  }
}
@media (pointer: coarse) {
  .cursor-dot, .cursor-ring {
    display: none;
  }
}

.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 28px 0;
  transition: all 0.4s var(--ease);
}

.nav .max-w {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav.scrolled {
  background: rgba(248, 247, 242, 0.95);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-bottom: 1.5px solid var(--primary);
  padding: 16px 0;
}

.nav-brand {
  font-family: var(--font-h);
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--primary);
  text-decoration: none;
  letter-spacing: -0.04em;
}

.nav-brand span {
  color: var(--accent);
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 36px;
  list-style: none;
}

.nav-menu a {
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color 0.25s;
  position: relative;
}

.nav-menu a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--primary);
  transition: width 0.3s var(--ease);
}

.nav-menu a:hover {
  color: var(--primary);
}

.nav-menu a:hover::after {
  width: 100%;
}

.nav-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 18px;
  border: 1.5px solid var(--primary);
  background: transparent;
  color: var(--primary);
  font-family: var(--font-h);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.25s var(--ease);
}

.nav-cta:hover {
  background: var(--primary);
  color: var(--bg);
}

.nav-toggle {
  display: none;
  background: none;
  border: none;
  color: var(--primary);
  cursor: pointer;
  padding: 4px;
  width: 32px;
  height: 32px;
}

.nav-toggle span {
  display: block;
  width: 22px;
  height: 2px;
  background: currentColor;
  margin: 5px auto;
  transition: all 0.3s;
}

@media (max-width: 768px) {
  .nav-menu {
    position: fixed;
    top: 0;
    right: -100%;
    width: min(280px, 80vw);
    height: 100vh;
    background: var(--bg-secondary);
    flex-direction: column;
    justify-content: center;
    gap: 28px;
    padding: 40px;
    transition: right 0.4s var(--ease);
    border-left: 2px solid var(--primary);
  }
  .nav-menu.open {
    right: 0;
  }
  .nav-menu a {
    font-size: 0.95rem;
  }
  .nav-toggle {
    display: block;
    z-index: 101;
  }
  .nav-overlay {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(28, 53, 36, 0.15);
    backdrop-filter: blur(4px);
    z-index: 99;
  }
  .nav-overlay.open {
    display: block;
  }
}

.hero {
  position: relative;
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 150px 0 80px;
  overflow: hidden;
  background: radial-gradient(circle at 12% 18%, rgba(229, 237, 232, 0.6) 0%, transparent 50%),
              radial-gradient(circle at 88% 82%, rgba(229, 237, 232, 0.5) 0%, transparent 55%),
              var(--bg);
}

.hero-canvas {
  position: absolute;
  inset: 0;
  z-index: 0;
  opacity: 0.4;
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
}

.hero-heading {
  font-family: var(--font-display);
  font-size: clamp(3rem, 7.5vw, 6.2rem);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.03em;
  margin-bottom: 24px;
  color: var(--primary);
}

.hero-heading .accent-text {
  font-family: var(--font-h);
  font-weight: 700;
  font-size: 0.9em;
  letter-spacing: -0.05em;
  color: var(--accent);
  display: block;
}

.hero-sub {
  font-size: clamp(1rem, 1.8vw, 1.15rem);
  color: var(--text-secondary);
  max-width: 560px;
  margin: 0 auto 36px;
  line-height: 1.65;
}

.hero-sub strong {
  color: var(--primary);
  font-weight: 600;
}

.hero-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 28px;
  background: var(--primary);
  color: var(--bg);
  font-family: var(--font-h);
  font-size: 0.88rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  border: 1.5px solid var(--primary);
  text-decoration: none;
  cursor: pointer;
  transition: all 0.25s var(--ease);
}

.btn-primary:hover {
  background: transparent;
  color: var(--primary);
  transform: translateY(-1px);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 26px;
  border: 1.5px solid var(--border);
  background: transparent;
  color: var(--primary);
  font-family: var(--font-h);
  font-size: 0.88rem;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.25s var(--ease);
}

.btn-secondary:hover {
  background: var(--bg-secondary);
  border-color: var(--primary);
  transform: translateY(-1px);
}

.marquee {
  overflow: hidden;
  border-top: 1.5px solid var(--primary);
  border-bottom: 1.5px solid var(--primary);
  padding: 14px 0;
  background: var(--bg-secondary);
}

.marquee-track {
  display: flex;
  gap: 40px;
  width: max-content;
  animation: scroll 35s linear infinite;
}

.marquee-item {
  font-family: var(--font-h);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--primary);
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 16px;
}

.marquee-item::after {
  content: '\2726';
  font-size: 0.5rem;
  color: var(--accent);
}

@keyframes scroll {
  to { transform: translateX(-50%); }
}

.section {
  padding: 96px 0;
  border-bottom: 1px solid var(--border);
}

#work {
  background: radial-gradient(circle at 85% 20%, rgba(229, 237, 232, 0.5) 0%, transparent 50%),
              var(--bg);
}

#journey {
  background: radial-gradient(circle at 15% 70%, rgba(229, 237, 232, 0.4) 0%, transparent 50%),
              var(--bg-secondary);
}

#about {
  background: radial-gradient(circle at 75% 80%, rgba(229, 237, 232, 0.55) 0%, transparent 50%),
              var(--bg);
}

#contact {
  background: radial-gradient(circle at 50% 50%, rgba(229, 237, 232, 0.6) 0%, transparent 70%),
              var(--bg-secondary);
}

.section-header {
  margin-bottom: 48px;
}

.section-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 12px;
}

.section-eyebrow::before {
  content: '';
  width: 24px;
  height: 1.5px;
  background: var(--accent);
}

.section-heading {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 4.5vw, 3.4rem);
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin-bottom: 14px;
  color: var(--primary);
}

.section-desc {
  color: var(--text-secondary);
  font-size: 0.95rem;
  max-width: 500px;
  line-height: 1.6;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(290px, 100%), 1fr));
  gap: 24px;
}

.project-card {
  background: var(--bg);
  border: 1.5px solid var(--primary);
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s var(--ease), box-shadow 0.3s var(--ease);
  position: relative;
}

.project-card:hover {
  transform: translate(-4px, -4px);
  box-shadow: 6px 6px 0px var(--primary);
}

.card-thumb {
  position: relative;
  width: 100%;
  padding-top: 55%;
  background: var(--bg-secondary);
  border-bottom: 1.5px solid var(--primary);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s;
}

.project-card:hover .card-thumb {
  background: var(--accent-light);
}

.card-thumb-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s var(--ease);
  z-index: 1;
}

.project-card:hover .card-thumb-img {
  transform: scale(1.05);
}

.card-label-large {
  font-family: var(--font-display);
  font-size: 4.5rem;
  font-weight: 500;
  opacity: 0.12;
  color: var(--primary);
  user-select: none;
  transition: transform 0.4s var(--ease), opacity 0.3s;
  z-index: 0;
}

.project-card:hover .card-label-large {
  transform: scale(1.15);
  opacity: 0.25;
}

.card-tag {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--bg);
  border: 1.5px solid var(--primary);
  color: var(--primary);
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 4px 8px;
  z-index: 2;
}

.card-body {
  padding: 20px;
  position: relative;
}

.card-title {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 500;
  margin-bottom: 4px;
  color: var(--primary);
}

.card-meta {
  font-size: 0.78rem;
  color: var(--text-secondary);
  padding-right: 32px;
}

.card-arrow {
  position: absolute;
  bottom: 20px;
  right: 20px;
  width: 28px;
  height: 28px;
  border: 1.5px solid var(--primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  font-size: 0.8rem;
  transition: all 0.25s var(--ease);
}

.project-card:hover .card-arrow {
  background: var(--primary);
  color: var(--bg);
  transform: rotate(-45deg);
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 24px;
  margin-top: 48px;
  padding-top: 40px;
  border-top: 1.5px solid var(--primary);
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.stat-num {
  font-family: var(--font-display);
  font-size: 2.6rem;
  font-weight: 500;
  line-height: 1;
  color: var(--primary);
}

.stat-num sup {
  font-size: 1rem;
  color: var(--accent);
}

.stat-label {
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-secondary);
}

.journey-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(270px, 100%), 1fr));
  gap: 16px;
}

.journey-card {
  background: var(--bg);
  border: 1.5px solid var(--primary);
  padding: 24px;
  position: relative;
  transition: transform 0.25s var(--ease), box-shadow 0.25s var(--ease);
}

.journey-card:hover {
  transform: translate(-3px, -3px);
  box-shadow: 4px 4px 0px var(--primary);
}

.journey-year {
  font-size: 0.72rem;
  color: var(--accent);
  font-weight: 700;
  display: block;
  margin-bottom: 10px;
}

.journey-card h3 {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 500;
  margin-bottom: 4px;
  color: var(--primary);
}

.journey-card .role {
  font-size: 0.78rem;
  color: var(--text-secondary);
  font-weight: 700;
  margin-bottom: 10px;
}

.journey-card p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.about-grid {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 48px;
  align-items: start;
}

@media (max-width: 860px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

.about-avatar {
  width: 100%;
  aspect-ratio: 4/5;
  background: var(--bg-secondary);
  border: 1.5px solid var(--primary);
  position: relative;
  overflow: hidden;
  box-shadow: 6px 6px 0px var(--primary);
  transition: transform 0.4s var(--ease), box-shadow 0.4s var(--ease);
}

.about-avatar:hover {
  transform: translate(-3px, -3px);
  box-shadow: 9px 9px 0px var(--accent);
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) contrast(1.15) sepia(10%);
  transition: filter 0.4s var(--ease), transform 0.4s var(--ease);
}

.about-avatar:hover .avatar-img {
  filter: grayscale(0%) contrast(1);
  transform: scale(1.02);
}

.avatar-badge {
  position: absolute;
  bottom: 12px;
  left: 12px;
  right: 12px;
  background: rgba(248, 247, 242, 0.9);
  backdrop-filter: blur(4px);
  border: 1px solid var(--primary);
  padding: 6px 12px;
  text-align: center;
}

.avatar-badge-label {
  font-size: 0.6rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-secondary);
}

.avatar-badge-value {
  font-size: 0.75rem;
  color: var(--primary);
  font-weight: 700;
}

.about-bio {
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--text-secondary);
  margin-bottom: 24px;
}

.about-bio strong {
  color: var(--primary);
  font-weight: 600;
}

.tools-grid {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 28px;
}

.tool-chip {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--bg);
  border: 1.5px solid var(--primary);
  padding: 6px 12px;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--primary);
}

.tool-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
}

.skills-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 24px;
}

@media (max-width: 480px) {
  .skills-list {
    grid-template-columns: 1fr;
  }
}

.skill-row {
  background: var(--bg-secondary);
  border: 1.5px solid var(--border);
  padding: 10px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.skill-name {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--primary);
}

.skill-bar-bg {
  width: 60px;
  height: 3px;
  background: var(--border);
  border-radius: 0px;
  overflow: hidden;
}

.skill-bar-fill {
  height: 100%;
  background: var(--primary);
}

.avail-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.avail-tag {
  padding: 5px 12px;
  font-size: 0.72rem;
  font-weight: 700;
  border: 1.5px solid var(--primary);
  color: var(--primary);
}

.avail-tag.green {
  border-color: var(--primary);
  color: var(--primary);
  background: var(--accent-light);
}

.contact-inner {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.contact-email {
  font-family: var(--font-display);
  font-size: clamp(1.4rem, 4.5vw, 3.2rem);
  font-weight: 500;
  color: var(--primary);
  text-decoration: none;
  transition: color 0.2s;
  letter-spacing: -0.02em;
}

.contact-email:hover {
  color: var(--accent);
}

.social-row {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.social-btn {
  width: 40px;
  height: 40px;
  border: 1.5px solid var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg);
  color: var(--primary);
  text-decoration: none;
  transition: all 0.2s var(--ease);
}

.social-btn:hover {
  background: var(--primary);
  color: var(--bg);
  transform: translate(-2px, -2px);
  box-shadow: 2px 2px 0px var(--primary);
}

.footer {
  border-top: 1px solid var(--border);
  padding: 24px 0;
  font-size: 0.72rem;
  color: var(--text-secondary);
}

.footer .max-w {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.footer a {
  color: var(--text-secondary);
  text-decoration: none;
}

.footer a:hover {
  color: var(--accent);
}

@media (max-width: 768px) {
  .footer .max-w {
    flex-direction: column;
    gap: 8px;
    text-align: center;
  }
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(28, 53, 36, 0.15);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 5000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  overflow-y: auto;
  padding: 40px 16px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s;
}

.modal-overlay.open {
  opacity: 1;
  pointer-events: all;
}

.modal-box {
  background: var(--bg);
  border: 2px solid var(--primary);
  width: 100%;
  max-width: 760px;
  padding: 32px;
  position: relative;
  transform: translateY(16px);
  transition: transform 0.3s var(--ease);
}

.modal-overlay.open .modal-box {
  transform: none;
}

.modal-close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 32px;
  height: 32px;
  background: var(--bg-secondary);
  border: 1.5px solid var(--primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--primary);
  font-size: 0.85rem;
  transition: all 0.2s;
}

.modal-close:hover {
  background: var(--primary);
  color: var(--bg);
}

.modal-hero {
  width: 100%;
  aspect-ratio: 16/7;
  overflow: hidden;
  margin-bottom: 24px;
  background: var(--surface);
  border: 1.5px solid var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-meta-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.modal-pill {
  padding: 4px 10px;
  border: 1.5px solid var(--primary);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--primary);
}

.modal-pill span {
  color: var(--accent);
}

.modal-section-title {
  font-family: var(--font-h);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 8px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.modal-text {
  color: var(--text-secondary);
  font-size: 0.88rem;
  line-height: 1.6;
  margin-bottom: 24px;
}

.modal-links {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.modal-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  font-size: 0.78rem;
  font-weight: 700;
  text-decoration: none;
  transition: transform 0.2s;
  border: 1.5px solid var(--primary);
}

.modal-link:hover {
  transform: translateY(-1px);
}

.modal-link.figma {
  background: var(--accent-light);
  color: var(--accent);
}

.modal-link.live {
  background: var(--primary);
  color: var(--bg);
}

.modal-link.github {
  background: var(--bg-secondary);
  color: var(--primary);
}

