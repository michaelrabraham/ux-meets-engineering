<template>
  <div class="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
    <div class="ambient" aria-hidden="true" />
    <SiteHeader />

    <main class="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <slot />
    </main>

    <SiteFooter />
  </div>
</template>
