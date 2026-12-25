<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { profile } from '../data/portfolio.js'

const headerRef = ref(null)
const innerRef = ref(null)
const navRef = ref(null)
const menuRef = ref(null)

const isWide = ref(false)
const isMeasuring = ref(false)
const activeSection = ref('about')

const navLinks = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

let lastCollapsedWidth = 0
let resizeObserver = null
let sectionObserver = null
let systemMedia = null

function getSystemScheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function getStoredScheme() {
  try {
    const val = localStorage.getItem('color-scheme')
    return val === 'light' || val === 'dark' ? val : null
  } catch {
    return null
  }
}

function applyMetaScheme(scheme) {
  const meta = document.querySelector('meta[name="color-scheme"]')
  if (meta) {
    meta.content = scheme ?? 'light dark'
  }
}

function toggleTheme() {
  const system = getSystemScheme()
  const current = getStoredScheme() ?? system
  const target = current === 'dark' ? 'light' : 'dark'

  if (target !== system) {
    try {
      localStorage.setItem('color-scheme', target)
    } catch {
      // Ignore storage errors
    }
    applyMetaScheme(target)
  } else {
    try {
      localStorage.removeItem('color-scheme')
    } catch {
      // Ignore storage errors
    }
    applyMetaScheme(null)
  }
}

function onStorageChange(event) {
  if (event.key === 'color-scheme') {
    applyMetaScheme(getStoredScheme())
  }
}

async function measureNav() {
  const inner = innerRef.value
  const menu = menuRef.value
  if (!inner || !menu) return

  const currentWidth = headerRef.value?.clientWidth ?? 0
  if (!isWide.value && currentWidth <= lastCollapsedWidth) {
    return
  }

  const wasOpen = !isWide.value && menu.matches(':popover-open')

  isMeasuring.value = true
  isWide.value = true
  menu.removeAttribute('popover')
  await nextTick()

  const fits = inner.scrollWidth <= inner.clientWidth

  if (fits) {
    isWide.value = true
    lastCollapsedWidth = 0
  } else {
    isWide.value = false
    lastCollapsedWidth = currentWidth
    menu.setAttribute('popover', 'auto')
    if (wasOpen) {
      menu.showPopover()
    }
  }

  requestAnimationFrame(() => {
    isMeasuring.value = false
  })
}

function closeMobileMenu() {
  const menu = menuRef.value
  if (!isWide.value && menu && menu.matches(':popover-open')) {
    menu.hidePopover()
  }
}

onMounted(() => {
  applyMetaScheme(getStoredScheme())
  window.addEventListener('storage', onStorageChange)
  systemMedia = window.matchMedia('(prefers-color-scheme: dark)')

  measureNav()

  resizeObserver = new ResizeObserver(() => {
    measureNav()
  })
  if (headerRef.value) resizeObserver.observe(headerRef.value)
  if (navRef.value) resizeObserver.observe(navRef.value)

  const sections = document.querySelectorAll('main section[id]')
  sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id
        }
      }
    },
    { rootMargin: '-35% 0px -55% 0px' },
  )
  sections.forEach((el) => sectionObserver.observe(el))
})

onBeforeUnmount(() => {
  window.removeEventListener('storage', onStorageChange)
  resizeObserver?.disconnect()
  sectionObserver?.disconnect()
  systemMedia = null
})
</script>

<template>
  <header
    ref="headerRef"
    class="site-header"
    :class="{ 'is-wide': isWide, 'is-measuring': isMeasuring }"
  >
    <div ref="innerRef" class="container header-inner">
      <a class="site-logo" href="#about">
        <span class="logo-mark" aria-hidden="true">{{ profile.initials }}</span>
        <span>{{ profile.name }}</span>
      </a>

      <div class="header-actions">
        <button
          class="theme-toggle"
          type="button"
          @click="toggleTheme"
        >
          <span class="theme-option theme-to-dark">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
            <span class="visually-hidden">Switch to dark theme</span>
          </span>
          <span class="theme-option theme-to-light">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
            <span class="visually-hidden">Switch to light theme</span>
          </span>
        </button>

        <nav ref="navRef" class="site-nav" aria-label="Primary">
          <button
            class="menu-button"
            type="button"
            popovertarget="site-menu"
            popovertargetaction="toggle"
            aria-controls="site-menu"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span>Menu</span>
          </button>

          <ul id="site-menu" ref="menuRef" class="site-menu" popover="auto">
            <li v-for="link in navLinks" :key="link.id">
              <a
                :href="link.href"
                :aria-current="activeSection === link.id ? 'page' : undefined"
                @click="closeMobileMenu"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  inset-block-start: 0;
  z-index: 40;
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: blur(10px);
  border-block-end: 1px solid var(--border);
}

.site-header.is-measuring * {
  transition: none !important;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-block-size: 4.25rem;
}

.header-inner > *,
.header-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
  white-space: nowrap;
}

.site-logo {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  font-weight: 700;
  color: var(--text-strong);
  text-decoration: none;
  min-block-size: 44px;
}

.logo-mark {
  display: inline-grid;
  place-items: center;
  inline-size: 2.125rem;
  block-size: 2.125rem;
  border-radius: var(--radius-sm);
  background: var(--gradient-brand);
  color: #ffffff;
  font-family: var(--mono);
  font-size: 0.875rem;
  font-weight: 700;
  box-shadow: 0 4px 12px -2px light-dark(rgba(91, 70, 246, 0.35), rgba(99, 102, 241, 0.4));
}

.theme-toggle,
.menu-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-inline-size: 44px;
  min-block-size: 44px;
  padding-inline: 0.75rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-strong);
  font: inherit;
  font-size: 0.9375rem;
  font-weight: 500;
  cursor: pointer;
}

.theme-toggle:hover,
.menu-button:hover {
  background: var(--surface-muted);
}

.menu-button {
  anchor-name: --menu-button;
}

.site-menu {
  position: fixed;
  inset: auto;
  inset-block-start: 4.5rem;
  inset-block-start: anchor(--menu-button bottom);
  inset-inline-end: 1rem;
  inline-size: min(80dvw, 18rem);
  max-inline-size: calc(100dvw - 2rem);
  block-size: fit-content;
  max-block-size: calc(100dvh - 6rem);
  margin: 0;
  margin-block-start: 0.5rem;
  padding: 0.5rem;
  list-style: none;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.16);
  overflow: auto;
}

.site-menu:not(:is(:popover-open, .\:popover-open)) {
  display: none;
}

.site-menu a {
  display: flex;
  align-items: center;
  min-block-size: 44px;
  padding-inline: 0.875rem;
  border-radius: var(--radius-sm);
  text-decoration: none;
  font-weight: 500;
  color: var(--text);
}

.site-menu a:hover {
  background: var(--surface-muted);
  color: var(--text-strong);
}

.site-menu a[aria-current='page'] {
  color: var(--accent);
  background: var(--accent-soft);
  font-weight: 600;
}

.site-header.is-wide .menu-button {
  display: none;
}

.site-header.is-wide .site-menu {
  position: static;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  inline-size: auto;
  max-inline-size: none;
  block-size: auto;
  max-block-size: none;
  overflow: visible;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  box-shadow: none;
}

.site-header.is-wide .site-menu::backdrop {
  display: none;
}

.site-header.is-wide .site-menu a {
  min-block-size: 40px;
  padding-inline: 0.75rem;
}

/* Theme toggle icon visibility driven by CSS color-scheme state */
.theme-to-light {
  display: none;
}

@media (prefers-color-scheme: dark) {
  .theme-to-dark {
    display: none;
  }
  .theme-to-light {
    display: inline-flex;
  }
}

:global(:root:has(> head > meta[name='color-scheme'][content='dark'])) .theme-to-dark {
  display: none;
}
:global(:root:has(> head > meta[name='color-scheme'][content='dark'])) .theme-to-light {
  display: inline-flex;
}

:global(:root:has(> head > meta[name='color-scheme'][content='light'])) .theme-to-dark {
  display: inline-flex;
}
:global(:root:has(> head > meta[name='color-scheme'][content='light'])) .theme-to-light {
  display: none;
}
</style>
