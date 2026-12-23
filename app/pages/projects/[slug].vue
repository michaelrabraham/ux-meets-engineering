<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))

const project = computed(() => getProjectBySlug(slug.value))

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Project not found'
  })
}

useSeoMeta({
  title: `${project.value.title} | Project`,
  description: project.value.summary
})
</script>

<template>
  <section class="mx-auto max-w-3xl">
    <NuxtLink to="/projects" class="text-sm font-medium text-[var(--accent)] underline-offset-2 hover:underline">
      Back to projects
    </NuxtLink>

    <h1 class="mt-4 font-display text-4xl sm:text-5xl">{{ project?.title }}</h1>
    <p class="mt-4 text-lg text-[var(--ink-soft)]">{{ project?.summary }}</p>

    <div class="mt-8 space-y-4">
      <article class="rounded-2xl border border-[var(--line)] bg-white/85 p-5">
        <h2 class="font-display text-2xl">Challenge</h2>
        <p class="mt-2 text-[var(--ink-soft)]">{{ project?.challenge }}</p>
      </article>

      <article class="rounded-2xl border border-[var(--line)] bg-white/85 p-5">
        <h2 class="font-display text-2xl">Approach</h2>
        <p class="mt-2 text-[var(--ink-soft)]">{{ project?.approach }}</p>
      </article>

      <article class="rounded-2xl border border-[var(--line)] bg-white/85 p-5">
        <h2 class="font-display text-2xl">Outcome</h2>
        <p class="mt-2 text-[var(--ink-soft)]">{{ project?.outcome }}</p>
        <p class="mt-3 text-sm font-medium text-[var(--ink)]">Impact: {{ project?.impact }}</p>
      </article>
    </div>
  </section>
</template>
