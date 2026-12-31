<script setup>
import { ArrowLeft, FolderKanban } from "lucide-vue-next";
import { useLocale } from "@/composables/useLocale.js";

const { t } = useLocale();
</script>

<template>
  <section
    class="mx-auto flex min-h-[75vh] max-w-4xl flex-col items-center justify-center px-5 pt-28 pb-20 text-center sm:px-8"
  >
    <p
      class="font-display text-7xl font-extrabold text-lime sm:text-9xl tabular-nums"
    >
      {{ t("notFound.code") }}
    </p>
    <h1 class="font-display mt-4 text-3xl font-bold uppercase sm:text-4xl">
      {{ t("notFound.title") }}
    </h1>
    <p class="mt-4 max-w-lg text-base text-ink-muted">
      {{ t("notFound.desc") }}
    </p>
    <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
      <RouterLink
        to="/"
        class="inline-flex min-h-11 items-center gap-2 rounded-full bg-lime px-6 py-2.5 text-sm font-semibold text-ink-dark transition-colors hover:bg-lime-bright"
      >
        <ArrowLeft class="h-4 w-4" aria-hidden="true" />
        <span>{{ t("notFound.backHome") }}</span>
      </RouterLink>
      <RouterLink
        to="/projects"
        class="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-6 py-2.5 text-sm font-semibold text-ink-light transition-colors hover:border-lime hover:text-lime"
      >
        <FolderKanban class="h-4 w-4" aria-hidden="true" />
        <span>{{ t("notFound.browseProjects") }}</span>
      </RouterLink>
    </div>
  </section>
</template>
