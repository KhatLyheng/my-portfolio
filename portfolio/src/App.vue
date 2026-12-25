<script setup>
import avatarImg from './assets/avatar.png'
import avatarImg2 from './assets/avatar-2.png'
import avatarImg3 from './assets/avatar-3.png'
import avatarImg4 from './assets/avatar-4.png'
import ContactForm from './components/ContactForm.vue'
import SiteHeader from './components/SiteHeader.vue'
import { profile, projects, skillGroups } from './data/portfolio.js'
</script>

<template>
  <a class="skip-link" href="#main-content">Skip to content</a>

  <SiteHeader />

  <main id="main-content" class="container">
    <section id="about" class="hero">
      <div class="hero-content">
        <p class="availability">
          <span class="status-dot" aria-hidden="true" />
          {{ profile.availability }} · {{ profile.location }}
        </p>
        <h1>
          <span class="gradient-text">{{ profile.headline }}</span>
        </h1>
        <p class="hero-bio">
          Hi, I’m <strong>{{ profile.name }}</strong>, a <span class="role-highlight">{{ profile.role }}</span>. {{ profile.bio }}
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#projects">View projects</a>
          <a class="btn btn-secondary" href="#contact">Get in touch</a>
        </div>
      </div>

      <div class="hero-media">
        <div class="avatar-collage">
          <div class="avatar-frame avatar-main">
            <img
              :src="avatarImg"
              :alt="`${profile.name} illustrated avatar`"
              width="260"
              height="260"
              fetchpriority="high"
              decoding="async"
            />
          </div>
          <div class="avatar-frame avatar-badge badge-top" aria-hidden="true">
            <img :src="avatarImg2" alt="" width="88" height="88" decoding="async" />
          </div>
          <div class="avatar-frame avatar-badge badge-left" aria-hidden="true">
            <img :src="avatarImg3" alt="" width="96" height="96" decoding="async" />
          </div>
          <div class="avatar-frame avatar-badge badge-bottom" aria-hidden="true">
            <img :src="avatarImg4" alt="" width="84" height="84" decoding="async" />
          </div>
        </div>
      </div>
    </section>

    <section id="projects" class="section" aria-labelledby="projects-heading">
      <div class="section-header">
        <p class="section-eyebrow">Selected Work</p>
        <h2 id="projects-heading">Projects</h2>
      </div>

      <div class="projects-grid">
        <article
          v-for="(project, index) in projects"
          :key="project.id"
          class="card project-card"
          :style="{ '--card-index': index }"
        >
          <div class="project-top">
            <h3>{{ project.title }}</h3>
            <span class="project-year">{{ project.year }}</span>
          </div>
          <p class="project-summary">{{ project.summary }}</p>
          <ul class="tag-list" aria-label="Technologies used">
            <li v-for="tag in project.tags" :key="tag" class="tag">
              {{ tag }}
            </li>
          </ul>
          <div class="project-links">
            <a :href="project.liveUrl" target="_blank" rel="noreferrer">
              Live demo →
            </a>
            <a :href="project.repoUrl" target="_blank" rel="noreferrer">
              Source code →
            </a>
          </div>
        </article>
      </div>
    </section>

    <section id="skills" class="section" aria-labelledby="skills-heading">
      <div class="section-header">
        <p class="section-eyebrow">Capabilities</p>
        <h2 id="skills-heading">Skills &amp; Tools</h2>
      </div>

      <div class="skills-grid">
        <article
          v-for="(group, index) in skillGroups"
          :key="group.category"
          class="card skill-card"
          :data-tone="index % 3"
        >
          <div class="skill-card-head">
            <span class="skill-dot" aria-hidden="true" />
            <h3>{{ group.category }}</h3>
          </div>
          <ul class="skill-list">
            <li v-for="item in group.items" :key="item" class="skill-pill">
              {{ item }}
            </li>
          </ul>
        </article>
      </div>
    </section>

    <section id="contact" class="section" aria-labelledby="contact-heading">
      <div class="contact-layout">
        <div class="contact-intro">
          <div class="section-header">
            <p class="section-eyebrow">Contact</p>
            <h2 id="contact-heading">Let’s work together</h2>
          </div>
          <p>
            Have a project in mind or just want to say hello? Send a message using the form, or reach out directly at
            <a class="inline-link" :href="`mailto:${profile.email}`">{{ profile.email }}</a>.
          </p>
          <ul class="social-links" aria-label="Social profiles">
            <li v-for="social in profile.socials" :key="social.label">
              <a class="social-chip" :href="social.href" target="_blank" rel="noreferrer">
                {{ social.label }}
              </a>
            </li>
          </ul>
        </div>

        <div class="card contact-card">
          <ContactForm />
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <p>© {{ new Date().getFullYear() }} {{ profile.name }}. Built with Vue &amp; Vite.</p>
      <a href="#about">Back to top ↑</a>
    </div>
  </footer>
</template>

<style scoped>
.hero {
  padding-block: clamp(3.5rem, 2.5rem + 5vw, 6.5rem);
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: clamp(2rem, 1.5rem + 2vw, 3.5rem);
}

@media (min-width: 48rem) {
  .hero {
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.85fr);
  }
}

.hero-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.35rem;
}

.hero-media {
  display: flex;
  justify-content: center;
}

.avatar-collage {
  position: relative;
  display: grid;
  place-items: center;
  padding: 1.75rem 2.25rem;
}

.avatar-frame {
  padding: 4px;
  border-radius: var(--radius-full);
  background: var(--gradient-brand);
  box-shadow: 0 20px 44px -16px light-dark(rgba(91, 70, 246, 0.35), rgba(6, 182, 212, 0.28));
  transition: transform 200ms ease;
}

.avatar-frame:hover {
  transform: scale(1.04);
}

.avatar-frame img {
  display: block;
  block-size: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: var(--radius-full);
  background: var(--surface);
}

.avatar-main img {
  inline-size: clamp(11.5rem, 9.5rem + 6vw, 15.5rem);
}

.avatar-badge {
  position: absolute;
  padding: 3px;
  box-shadow: 0 12px 28px -10px light-dark(rgba(20, 19, 34, 0.28), rgba(0, 0, 0, 0.6));
}

.badge-top {
  inset-block-start: 0.25rem;
  inset-inline-end: 0.5rem;
  background: linear-gradient(135deg, var(--accent-2), var(--accent));
}

.badge-top img {
  inline-size: clamp(4.25rem, 3.5rem + 2vw, 5.5rem);
}

.badge-left {
  inset-block-end: 1.5rem;
  inset-inline-start: 0;
  background: linear-gradient(135deg, var(--accent-3), var(--accent));
}

.badge-left img {
  inline-size: clamp(4.5rem, 3.75rem + 2vw, 5.75rem);
}

.badge-bottom {
  inset-block-end: 0;
  inset-inline-end: 1.25rem;
  background: linear-gradient(135deg, var(--accent), var(--accent-3));
}

.badge-bottom img {
  inline-size: clamp(4rem, 3.25rem + 2vw, 5rem);
}

.availability {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.9rem;
  border-radius: var(--radius-full);
  border: 1px solid color-mix(in srgb, var(--accent) 30%, var(--border));
  background: color-mix(in srgb, var(--surface) 85%, transparent);
  backdrop-filter: blur(8px);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-strong);
}

.status-dot {
  inline-size: 0.55rem;
  block-size: 0.55rem;
  border-radius: var(--radius-full);
  background: var(--success);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--success) 25%, transparent);
}

.hero h1 {
  max-inline-size: 17ch;
}

.gradient-text {
  background: linear-gradient(
    120deg,
    var(--text-strong) 0%,
    var(--accent) 48%,
    var(--accent-2) 82%,
    var(--accent-3) 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-bio {
  max-inline-size: 56ch;
  font-size: clamp(1.0625rem, 1rem + 0.35vw, 1.25rem);
}

.role-highlight {
  color: var(--accent);
  font-weight: 600;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.875rem;
  margin-block-start: 0.5rem;
}

.projects-grid,
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17.5rem), 1fr));
  gap: 1.35rem;
}

.card {
  container-type: inline-size;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding: 1.5rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--surface) 92%, transparent);
  backdrop-filter: blur(8px);
  transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
}

.project-card::before {
  content: '';
  position: absolute;
  inset-block-start: 0;
  inset-inline: 0;
  block-size: 3px;
  background: var(--gradient-brand);
}

.project-card:hover,
.skill-card:hover {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--accent) 55%, var(--border));
  box-shadow: 0 16px 32px -14px light-dark(rgba(91, 70, 246, 0.22), rgba(0, 0, 0, 0.55));
}

.project-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
}

.project-year {
  font-family: var(--mono);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.15rem 0.55rem;
  border-radius: var(--radius-full);
  background: var(--accent-soft);
  color: var(--accent);
}

.project-summary {
  flex: 1;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.tag {
  padding: 0.25rem 0.65rem;
  border-radius: var(--radius-full);
  border: 1px solid color-mix(in srgb, var(--accent) 20%, var(--border));
  background: var(--surface-muted);
  font-family: var(--mono);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--text-strong);
}

.project-links {
  display: flex;
  gap: 1.25rem;
  padding-block-start: 0.75rem;
  border-block-start: 1px solid var(--border);
  font-size: 0.9375rem;
  font-weight: 600;
}

.project-links a,
.inline-link,
.site-footer a {
  color: var(--accent);
  text-decoration: none;
}

.project-links a:hover,
.inline-link:hover,
.site-footer a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.skill-card-head {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.skill-dot {
  inline-size: 0.75rem;
  block-size: 0.75rem;
  border-radius: var(--radius-full);
  background: var(--accent);
}

.skill-card[data-tone='1'] .skill-dot {
  background: var(--accent-2);
}

.skill-card[data-tone='2'] .skill-dot {
  background: var(--accent-3);
}

.skill-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.skill-pill {
  padding: 0.375rem 0.75rem;
  border-radius: var(--radius-sm);
  background: var(--surface-muted);
  color: var(--text-strong);
  font-size: 0.9rem;
  font-weight: 500;
}

.contact-layout {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
  gap: 2.5rem;
  align-items: start;
}

.contact-intro {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.contact-intro .section-header {
  margin-block-end: 0;
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.social-chip {
  display: inline-flex;
  align-items: center;
  min-block-size: 40px;
  padding-inline: 0.9rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-strong);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: border-color 150ms ease, background-color 150ms ease, color 150ms ease;
}

.social-chip:hover {
  border-color: var(--accent);
  background: var(--accent-soft);
  color: var(--accent);
}

.contact-card {
  padding: 1.75rem;
}

.site-footer {
  border-block-start: 1px solid var(--border);
  padding-block: 2rem;
  font-size: 0.9375rem;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

@media (forced-colors: active) {
  .gradient-text {
    background: none;
    color: CanvasText;
  }
}
</style>
