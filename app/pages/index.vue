<script setup lang="ts">
const { data: stats } = await useFetch('/api/portfolio-stats')

useSeoMeta({
  title: 'UX Meets Engineering',
  description: 'Portfolio of Michael Abraham, a UX Engineer focused on turning design direction into production-ready frontend experiences.'
})
</script>

<template>
  <section class="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
    <div>
      <p class="inline-block rounded-full border border-[var(--line)] bg-white/75 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)]">
        Michael Abraham | UX Engineer
      </p>
      <h1 class="mt-5 max-w-3xl font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
        I build user-centered experiences and ship them with real front-end code.
      </h1>
      <p class="mt-4 max-w-2xl text-lg text-[var(--ink-soft)]">
        I have spent the last 15 years designing and building business websites. Today, I work at Nebraska Furniture Mart, partnering with design and engineering teams to turn good ideas into usable, performant experiences.
      </p>

      <div class="mt-8 flex flex-wrap gap-3">
        <NuxtLink to="/projects" class="rounded-full bg-[var(--accent)] px-5 py-2.5 font-medium text-white transition hover:brightness-95">
          Explore projects
        </NuxtLink>
        <NuxtLink to="/about" class="rounded-full border border-[var(--line)] bg-white px-5 py-2.5 font-medium text-[var(--ink)] transition hover:bg-[var(--panel)]">
          About my approach
        </NuxtLink>
      </div>
    </div>

    <div class="rounded-3xl border border-[var(--line)] bg-white/85 p-6 shadow-sm">
      <h2 class="font-display text-2xl">Current focus</h2>
      <ul class="mt-4 space-y-3 text-[var(--ink-soft)]">
        <li>Setting front-end standards across multiple internal teams</li>
        <li>Growing and maintaining design systems in production</li>
        <li>Accessibility, performance, and mobile-first implementation</li>
      </ul>

      <dl v-if="stats" class="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--line)] pt-4 text-sm">
        <div>
          <dt class="text-[var(--ink-soft)]">Projects</dt>
          <dd class="font-semibold text-[var(--ink)]">{{ stats.projectCount }}</dd>
        </div>
        <div>
          <dt class="text-[var(--ink-soft)]">Case studies</dt>
          <dd class="font-semibold text-[var(--ink)]">{{ stats.caseStudyCount }}</dd>
        </div>
        <div>
          <dt class="text-[var(--ink-soft)]">Perf target</dt>
          <dd class="font-semibold text-[var(--ink)]">{{ stats.lighthouseTarget }}</dd>
        </div>
        <div>
          <dt class="text-[var(--ink-soft)]">Updated</dt>
          <dd class="font-semibold text-[var(--ink)]">{{ stats.updatedAt }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
