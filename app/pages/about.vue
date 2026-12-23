<script setup lang="ts">
useSeoMeta({
  title: 'About',
  description: 'About Michael Abraham, UX Engineer.'
})
</script>

<template>
  <section class="mx-auto max-w-3xl">
    <h1 class="font-display text-4xl sm:text-5xl">About</h1>
    <p class="mt-5 text-lg text-[var(--ink-soft)]">
      I am a UX Engineer with 15 years of experience designing, building, and supporting business websites.
      My sweet spot is bridging product design and front-end execution, with a strong emphasis on accessibility, performance, and practical delivery.
    </p>

    <div class="mt-8 rounded-2xl border border-[var(--line)] bg-white/85 p-5">
      <h2 class="font-display text-2xl">A background across both disciplines</h2>
      <p class="mt-3 text-[var(--ink-soft)]">
        I have held dedicated UX design roles, front-end development roles, and roles that bring both together. That range is why UX engineering feels like a natural fit: I can carry the intent behind an experience from design decisions through to production-ready code. In my current role, I work in that space between design and engineering, helping teams build accessible interfaces and design systems that work in practice and supporting the design and development teams.
      </p>
    </div>

    <div class="mt-8 rounded-2xl border border-[var(--line)] bg-white/85 p-5">
      <h2 class="font-display text-2xl">Experience highlights</h2>
      <ul class="mt-4 space-y-3 text-[var(--ink-soft)]">
        <li><span class="font-semibold text-[var(--ink)]">UX design:</span> At Nebraska Furniture Mart, I created wireframes, prototypes, and mockups, then used testing and analytics to guide improvements.</li>
        <li><span class="font-semibold text-[var(--ink)]">Front-end development:</span> For more than a decade, I designed and built responsive websites for clients, and later developed UI functionality and page templates at NFM.</li>
        <li><span class="font-semibold text-[var(--ink)]">UX engineering:</span> In my current role, I support four internal IT teams and define front-end standards. I also led NFM's design system and Storybook component library from development through production.</li>
        <li><span class="font-semibold text-[var(--ink)]">Business impact:</span> I built a Workfront–Azure DevOps integration that saved the company more than $50,000 by avoiding the need for an external contractor.</li>
      </ul>
    </div>

    <div class="mt-4 rounded-2xl border border-[var(--line)] bg-white/80 p-5">
      <h2 class="font-display text-2xl">Core strengths</h2>
      <ul class="mt-4 space-y-3 text-[var(--ink-soft)]">
        <li><span class="font-semibold text-[var(--ink)]">UX and design:</span> User-centered design, wireframing, prototyping, UI design, A/B testing, and behavioral analytics.</li>
        <li><span class="font-semibold text-[var(--ink)]">Front-end:</span> HTML, CSS/Sass, JavaScript, Tailwind, React,  Vue, responsive and mobile-first development, accessibility, and performance.</li>
        <li><span class="font-semibold text-[var(--ink)]">Systems and delivery:</span> Design systems, Storybook and component libraries, CMS customization, front-end standards, Azure DevOps, and Workfront Fusion.</li>
      </ul>
    </div>

    <div class="mt-4 rounded-2xl border border-[var(--line)] bg-white/80 p-5">
      <h2 class="font-display text-2xl">Beyond the interface</h2>
      <p class="mt-2 text-[var(--ink-soft)]">
        I also have hands-on experience with server management and network setup. I self-host my personal project site and this portfolio on a VPS using Coolify.
      </p>
    </div>

    <div class="mt-6">
      <NuxtLink to="/resume" class="inline-flex rounded-full border border-[var(--line)] bg-white px-5 py-2.5 font-medium text-[var(--ink)] transition hover:bg-[var(--panel)]">
        View resume
      </NuxtLink>
    </div>
  </section>
</template>
