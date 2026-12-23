<script setup lang="ts">
const route = useRoute()

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/resume', label: 'Resume' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' }
]
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-[var(--line)] bg-[color-mix(in_oklab,var(--bg)_88%,white)]/90 backdrop-blur">
    <div class="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
      <NuxtLink to="/" class="flex flex-col justify-start font-display text-xl tracking-tight text-[var(--ink)]">
        <span>Michael Abraham</span>
        <span class="text-sm">UX Meets Engineering</span>
      </NuxtLink>

      <nav class="flex items-center gap-1 rounded-full border border-[var(--line)] bg-white/70 p-1">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="rounded-full px-3 py-1.5 text-sm font-medium transition"
          :class="route.path === link.to ? 'bg-[var(--accent)] text-white' : 'text-[var(--ink-soft)] hover:text-[var(--ink)]'"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
