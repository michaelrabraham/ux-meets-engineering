<script setup lang="ts">
const { tags, activeTag, filteredProjects } = useProjects()

useSeoMeta({
  title: 'Resume',
  description: 'Resume of Michael Abraham, showcasing UX engineering and front-end expertise.'
})
</script>

<template>
  <section class="mx-auto max-w-2xl">
    <h1 class="font-display text-4xl sm:text-5xl">Resume</h1>
    <p class="mt-4 text-lg text-[var(--ink-soft)]">
      Michael Abraham is a UX engineer and front-end developer with expertise in building accessible, consistent design systems.
    </p>
  </section>
</template>