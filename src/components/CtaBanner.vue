<script setup>
import { ArrowUpRight, Download } from "lucide-vue-next";
import { useLocale } from "@/composables/useLocale.js";
import { profile } from "@/data/profile.js";

const { t } = useLocale();
</script>

<template>
  <section class="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
    <div
      class="relative overflow-hidden rounded-[2rem] bg-lime px-6 py-14 text-center text-ink-dark sm:px-12 sm:py-20 md:rounded-[2.75rem]"
    >
      <!-- Subtle geometric star accents mirroring Das Grüne CTA -->
      <div
        class="mb-6 flex items-center justify-center gap-5 text-ink-dark/45"
        aria-hidden="true"
      >
        <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
        </svg>
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
        </svg>
        <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
        </svg>
      </div>

      <h2
        class="font-display mx-auto max-w-3xl text-2xl font-extrabold uppercase leading-[0.98] sm:text-4xl md:text-5xl lg:text-6xl"
      >
        {{ t("cta.headingLine1") }}
        <br />
        {{ t("cta.headingLine2") }}
      </h2>

      <div class="mt-9 flex flex-wrap items-center justify-center gap-3.5">
        <RouterLink
          to="/contact"
          class="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink-dark px-7 py-3 text-sm font-semibold uppercase tracking-wide text-lime transition-transform duration-200 hover:-translate-y-0.5 hover:bg-ink-dark/90"
        >
          <span>{{ t("cta.talkNow") }}</span>
          <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
        </RouterLink>

        <a
          :href="profile.cvUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink-dark/60 px-7 py-3 text-sm font-semibold uppercase tracking-wide text-ink-dark transition-colors duration-200 hover:bg-ink-dark hover:text-lime"
        >
          <Download class="h-4 w-4" aria-hidden="true" />
          <span>{{ t("cta.downloadCv") }}</span>
        </a>
      </div>
    </div>
  </section>
</template>
