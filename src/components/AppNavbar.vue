<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import { Menu, X, ArrowUpRight } from "lucide-vue-next";
import { useLocale } from "@/composables/useLocale.js";
import { profile } from "@/data/profile.js";

const route = useRoute();
const { locale, toggleLocale, t } = useLocale();

const isScrolled = ref(false);
const mobileOpen = ref(false);

const isLimeTheme = computed(
  () => route.name === "home" && !isScrolled.value && !mobileOpen.value,
);

const navItems = computed(() => [
  { to: "/about", label: t("nav.about"), name: "about" },
  { to: "/projects", label: t("nav.projects"), name: "projects" },
  { to: "/contact", label: t("nav.contact"), name: "contact" },
]);

function handleScroll() {
  isScrolled.value = window.scrollY > 24;
}

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false;
  },
);

onMounted(() => {
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <header
    :data-theme="isLimeTheme ? 'lime' : 'dark'"
    class="fixed inset-x-0 top-0 z-50 transition-colors duration-300"
    :class="
      isLimeTheme
        ? 'bg-lime/95 text-ink-dark backdrop-blur-sm border-b border-ink-dark/10'
        : 'bg-canvas/90 text-ink-light backdrop-blur-md border-b border-white/10'
    "
  >
    <div
      class="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
    >
      <!-- Brand -->
      <RouterLink
        to="/"
        class="font-display text-xl font-extrabold tracking-tight transition-opacity hover:opacity-80"
        :class="isLimeTheme ? 'text-ink-dark' : 'text-lime'"
      >
        {{ profile.brand }}
      </RouterLink>

      <!-- Desktop Nav -->
      <nav aria-label="Primary" class="hidden items-center gap-8 md:flex">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="text-sm font-medium transition-opacity hover:opacity-100"
          :class="[
            route.name === item.name ||
            (item.name === 'projects' && route.name === 'project-detail')
              ? 'opacity-100 underline underline-offset-8 decoration-2'
              : 'opacity-75',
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
          class="inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors"
          :class="
            isLimeTheme
              ? 'border-ink-dark/35 text-ink-dark hover:bg-ink-dark hover:text-lime'
              : 'border-white/20 text-ink-light hover:border-lime hover:text-lime'
          "
        >
          <span>{{ t("nav.cv") }}</span>
          <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <button
          type="button"
          data-testid="lang-toggle"
          :aria-label="`Switch language, current ${locale.toUpperCase()}`"
          class="inline-flex cursor-pointer items-center rounded-full border px-3 py-1.5 font-mono text-xs font-semibold uppercase transition-colors"
          :class="
            isLimeTheme
              ? 'border-ink-dark bg-ink-dark text-lime hover:bg-ink-dark/85'
              : 'border-lime/40 bg-lime/10 text-lime hover:bg-lime hover:text-ink-dark'
          "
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
          class="inline-flex h-10 cursor-pointer items-center rounded-full border px-3 font-mono text-xs font-semibold uppercase transition-colors"
          :class="
            isLimeTheme
              ? 'border-ink-dark bg-ink-dark text-lime'
              : 'border-lime/40 bg-lime/10 text-lime'
          "
          @click="toggleLocale"
        >
          {{ locale.toUpperCase() }}
        </button>

        <button
          type="button"
          class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors"
          :class="
            isLimeTheme
              ? 'border-ink-dark/30 text-ink-dark'
              : 'border-white/20 text-ink-light'
          "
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
