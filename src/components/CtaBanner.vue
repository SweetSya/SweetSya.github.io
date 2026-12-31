<script setup>
import { ArrowUpRight, Download } from "lucide-vue-next";
import DecryptedText from "@/components/DecryptedText.vue";
import { useLocale } from "@/composables/useLocale.js";
import { profile } from "@/data/profile.js";

const { t } = useLocale();
</script>

<template>
  <section class="relative overflow-hidden border-t border-white/10">
    <!-- Subtle cyan ambient glow directly on unified dark canvas -->
    <div
      class="pointer-events-none absolute -top-24 left-1/2 h-56 w-[34rem] -translate-x-1/2 rounded-full bg-lime/10 blur-3xl"
      aria-hidden="true"
    />

    <div
      class="relative mx-auto max-w-7xl px-5 py-20 text-center text-ink-light sm:px-8 lg:px-12 lg:py-28"
    >
      <div
        data-aos="fade-down"
        class="mb-6 flex items-center justify-center gap-5 text-lime/65"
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
        data-aos="fade-up"
        data-aos-delay="80"
        class="font-display mx-auto max-w-3xl text-2xl font-extrabold uppercase leading-[1.02] sm:text-4xl md:text-5xl lg:text-6xl"
      >
        <DecryptedText
          :text="t('cta.headingLine1')"
          animate-on="view"
          effect="scramble"
          :sequential="true"
          reveal-direction="start"
          :speed="36"
          scramble-color="#61f5e1"
        />
        <br />
        <span class="text-lime">
          <DecryptedText
            :text="t('cta.headingLine2')"
            animate-on="view"
            effect="scramble"
            :sequential="true"
            reveal-direction="start"
            :speed="40"
            scramble-color="#f5f5f5"
          />
        </span>
      </h2>

      <div
        data-aos="fade-up"
        data-aos-delay="160"
        class="mt-9 flex flex-wrap items-center justify-center gap-3.5"
      >
        <RouterLink
          to="/contact"
          class="inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-7 py-3 text-sm font-semibold uppercase tracking-wide text-ink-dark transition-transform duration-200 hover:-translate-y-0.5 hover:bg-lime-bright"
        >
          <span>{{ t("cta.talkNow") }}</span>
          <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
        </RouterLink>

        <a
          :href="profile.cvUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-7 py-3 text-sm font-semibold uppercase tracking-wide text-ink-light transition-colors duration-200 hover:border-lime hover:text-lime"
        >
          <Download class="h-4 w-4" aria-hidden="true" />
          <span>{{ t("cta.downloadCv") }}</span>
        </a>
      </div>
    </div>
  </section>
</template>
