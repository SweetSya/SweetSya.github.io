<script setup>
import { ArrowUpRight } from "lucide-vue-next";
import { useLocale } from "@/composables/useLocale.js";
import { profile } from "@/data/profile.js";

const { t } = useLocale();
</script>

<template>
  <footer class="border-t border-white/10 bg-canvas text-ink-light">
    <div class="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
      <!-- Centered Acid Lime Wordmark -->
      <div class="flex flex-col items-center text-center">
        <RouterLink
          to="/"
          class="font-display text-3xl font-extrabold tracking-tight text-ink-light transition-opacity hover:opacity-85 sm:text-4xl"
        >
          Sy<span class="text-lime">A</span>
        </RouterLink>

        <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            v-for="social in profile.socials"
            :key="social.name"
            :href="social.url"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="`${social.name} (${social.handle})`"
            class="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-ink-light/85 transition-colors hover:border-lime hover:text-lime"
          >
            <span>{{ social.name }}</span>
            <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div
        class="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 font-mono text-xs text-ink-muted sm:flex-row"
      >
        <span>{{ t("footer.location") }}</span>
        <span>{{ t("footer.rights") }}</span>
        <span>{{ t("footer.builtWith") }}</span>
      </div>
    </div>
  </footer>
</template>
