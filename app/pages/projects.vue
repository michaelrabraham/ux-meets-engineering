<script setup lang="ts">
const { tags, activeTag, filteredProjects } = useProjects()

useSeoMeta({
  title: 'Projects',
  description: 'Selected UX engineering and front-end projects from Michael Abraham.'
})
</script>

<template>
  <section>
    <div class="max-w-3xl">
      <h1 class="font-display text-4xl sm:text-5xl">Projects</h1>
      <p class="mt-4 text-lg text-[var(--ink-soft)]">
        A few projects that represent my recent UX engineering work, plus a personal product build.
      </p>
    </div>

    <div class="mt-6 flex flex-wrap gap-2">
      <button
        v-for="tag in tags"
        :key="tag"
        class="rounded-full border px-4 py-2 text-sm font-medium capitalize transition"
        :class="activeTag === tag
          ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
          : 'border-[var(--line)] bg-white text-[var(--ink-soft)] hover:text-[var(--ink)]'"
        @click="activeTag = tag"
      >
        {{ tag }}
      </button>
    </div>

    <div class="mt-6 grid gap-4 md:grid-cols-2">
      <article
        v-for="project in filteredProjects"
        :key="project.slug"
        class="rounded-2xl border border-[var(--line)] bg-white/80 p-5 shadow-sm"
      >
        <h2 class="font-display text-2xl">{{ project.title }}</h2>
        <p class="mt-2 text-[var(--ink-soft)]">{{ project.summary }}</p>
        <p class="mt-4 text-sm font-medium text-[var(--ink)]">Impact: {{ project.impact }}</p>
        <div class="mt-3 flex flex-wrap gap-2">
          <span
            v-for="tag in project.tags"
            :key="tag"
            class="rounded-full bg-[var(--panel)] px-3 py-1 text-xs uppercase tracking-[0.08em] text-[var(--ink-soft)]"
          >
            {{ tag }}
          </span>
        </div>
        <NuxtLink
          :to="`/projects/${project.slug}`"
          class="mt-5 inline-flex text-sm font-medium text-[var(--accent)] underline-offset-2 hover:underline"
        >
          Read case study
        </NuxtLink>
      </article>
    </div>
  </section>
</template>
