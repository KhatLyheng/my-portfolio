<script setup>
import ContactForm from './components/ContactForm.vue'
import SiteHeader from './components/SiteHeader.vue'
import { profile, projects, skillGroups } from './data/portfolio.js'
</script>

<template>
  <a class="skip-link" href="#main-content">Skip to content</a>

  <SiteHeader />

  <main id="main-content" class="container">
    <section id="about" class="hero">
      <p class="availability">
        <span class="status-dot" aria-hidden="true" />
        {{ profile.availability }} · {{ profile.location }}
      </p>
      <h1>{{ profile.headline }}</h1>
      <p class="hero-bio">
        Hi, I’m <strong>{{ profile.name }}</strong>, a {{ profile.role }}. {{ profile.bio }}
      </p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#projects">View projects</a>
        <a class="btn btn-secondary" href="#contact">Get in touch</a>
      </div>
    </section>

    <section id="projects" class="section" aria-labelledby="projects-heading">
      <div class="section-header">
        <p class="section-eyebrow">Selected Work</p>
        <h2 id="projects-heading">Projects</h2>
      </div>

      <div class="projects-grid">
        <article v-for="project in projects" :key="project.id" class="card project-card">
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
              Live demo
            </a>
            <a :href="project.repoUrl" target="_blank" rel="noreferrer">
              Source code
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
        <article v-for="group in skillGroups" :key="group.category" class="card skill-card">
          <h3>{{ group.category }}</h3>
          <ul class="skill-list">
            <li v-for="item in group.items" :key="item">{{ item }}</li>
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
              <a :href="social.href" target="_blank" rel="noreferrer">
                {{ social.label }}
              </a>
            </li>
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <p>© {{ new Date().getFullYear() }} {{ profile.name }}. Built with Vue &amp; Vite.</p>
      <a href="#about">Back to top</a>
    </div>
  </footer>
</template>

<style scoped>
.hero {
  padding-block: clamp(3.5rem, 2.5rem + 5vw, 6.5rem);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.25rem;
}

.availability {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.75rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-strong);
}

.status-dot {
  inline-size: 0.5rem;
  block-size: 0.5rem;
  border-radius: var(--radius-full);
  background: var(--success);
}

.hero h1 {
  max-inline-size: 18ch;
}

.hero-bio {
  max-inline-size: 56ch;
  font-size: clamp(1.0625rem, 1rem + 0.35vw, 1.25rem);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-block-start: 0.5rem;
}

.projects-grid,
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17.5rem), 1fr));
  gap: 1.25rem;
}

.card {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  padding: 1.5rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
  background: var(--surface);
}

.project-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
}

.project-year {
  font-family: var(--mono);
  font-size: 0.8125rem;
  color: var(--text);
}

.project-summary {
  flex: 1;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.tag {
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-full);
  background: var(--surface-muted);
  font-family: var(--mono);
  font-size: 0.75rem;
  color: var(--text-strong);
}

.project-links {
  display: flex;
  gap: 1rem;
  padding-block-start: 0.5rem;
  border-block-start: 1px solid var(--border);
  font-size: 0.9375rem;
  font-weight: 600;
}

.project-links a,
.inline-link,
.social-links a,
.site-footer a {
  color: var(--accent);
  text-decoration: none;
}

.project-links a:hover,
.inline-link:hover,
.social-links a:hover,
.site-footer a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.skill-list {
  margin: 0;
  padding-inline-start: 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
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
  gap: 1rem;
  list-style: none;
  padding: 0;
  margin: 0;
  font-weight: 600;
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
</style>
