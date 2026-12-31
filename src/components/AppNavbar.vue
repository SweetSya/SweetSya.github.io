<script setup>
import { ref, computed, watch } from "vue";
import { useRoute } from "vue-router";
import { Menu, X, ArrowUpRight } from "lucide-vue-next";
import { useLocale } from "@/composables/useLocale.js";
import { profile } from "@/data/profile.js";

const route = useRoute();
const { locale, toggleLocale, t } = useLocale();

const mobileOpen = ref(false);

const navItems = computed(() => [
  { to: "/about", label: t("nav.about"), name: "about" },
  { to: "/projects", label: t("nav.projects"), name: "projects" },
  { to: "/contact", label: t("nav.contact"), name: "contact" },
]);

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false;
  },
);
</script>

<template>
  <header
    data-theme="dark"
    class="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-canvas/90 text-ink-light backdrop-blur-md transition-colors duration-300"
  >
    <div
      class="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
    >
      <!-- Brand -->
      <RouterLink
        to="/"
        class="font-display text-xl font-extrabold tracking-tight text-ink-light transition-colors hover:text-lime"
      >
        Sweet<span class="text-lime">Sya</span>
      </RouterLink>

      <!-- Desktop Nav -->
      <nav aria-label="Primary" class="hidden items-center gap-8 md:flex">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="text-sm font-medium transition-colors hover:text-lime"
          :class="[
            route.name === item.name ||
            (item.name === 'projects' && route.name === 'project-detail')
              ? 'text-lime underline underline-offset-8 decoration-2'
              : 'text-ink-light/75',
          ]"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <!-- Desktop Actions -->
      <div class="hidden items-center gap-2.5 md:flex">
        <a
          :href="profile.cvUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 rounded-full border border-white/20 px-3.5 py-1.5 font-mono text-xs font-medium text-ink-light transition-colors hover:border-lime hover:text-lime"
        >
          <span>{{ t("nav.cv") }}</span>
          <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <button
          type="button"
          data-testid="lang-toggle"
          :aria-label="`Switch language, current ${locale.toUpperCase()}`"
          class="inline-flex cursor-pointer items-center rounded-full border border-lime/40 bg-lime/10 px-3 py-1.5 font-mono text-xs font-semibold uppercase text-lime transition-colors hover:bg-lime hover:text-ink-dark"
          @click="toggleLocale"
        >
          {{ locale.toUpperCase() }}
        </button>
      </div>

      <!-- Mobile Controls -->
      <div class="flex items-center gap-2 md:hidden">
        <button
          type="button"
          data-testid="lang-toggle-mobile"
          :aria-label="`Switch language, current ${locale.toUpperCase()}`"
          class="inline-flex h-10 cursor-pointer items-center rounded-full border border-lime/40 bg-lime/10 px-3 font-mono text-xs font-semibold uppercase text-lime transition-colors"
          @click="toggleLocale"
        >
          {{ locale.toUpperCase() }}
        </button>

        <button
          type="button"
          class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 text-ink-light transition-colors hover:border-lime hover:text-lime"
          :aria-expanded="mobileOpen"
          :aria-label="mobileOpen ? t('nav.closeMenu') : t('nav.menu')"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" class="h-5 w-5" aria-hidden="true" />
          <Menu v-else class="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <!-- Mobile Drawer -->
    <div
      v-if="mobileOpen"
      class="border-t border-white/10 bg-canvas px-6 py-6 text-ink-light md:hidden"
    >
      <nav aria-label="Mobile" class="flex flex-col gap-2">
        <RouterLink
          to="/"
          class="flex min-h-11 items-center rounded-xl px-3 font-display text-lg font-bold transition-colors hover:bg-surface"
          :class="route.name === 'home' ? 'text-lime' : 'text-ink-light'"
        >
          {{ t("nav.home") }}
        </RouterLink>
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="flex min-h-11 items-center rounded-xl px-3 font-display text-lg font-bold transition-colors hover:bg-surface"
          :class="
            route.name === item.name ||
            (item.name === 'projects' && route.name === 'project-detail')
              ? 'text-lime'
              : 'text-ink-light'
          "
        >
          {{ item.label }}
        </RouterLink>
        <a
          :href="profile.cvUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-lime px-5 font-semibold text-ink-dark"
        >
          <span>{{ t("cta.downloadCv") }}</span>
          <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
        </a>
      </nav>
    </div>
  </header>
</template>
