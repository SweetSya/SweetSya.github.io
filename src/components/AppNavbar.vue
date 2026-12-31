<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import { X, ArrowUpRight } from "lucide-vue-next";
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

const drawerItems = computed(() => [
  { to: "/", label: t("nav.home"), name: "home" },
  ...navItems.value,
]);

function isActive(name) {
  return (
    route.name === name ||
    (name === "projects" && route.name === "project-detail")
  );
}

function handleKeydown(event) {
  if (event.key === "Escape" && mobileOpen.value) {
    mobileOpen.value = false;
  }
}

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false;
  },
);

watch(mobileOpen, (open) => {
  if (typeof document === "undefined") return;
  document.body.style.overflow = open ? "hidden" : "";
});

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
  if (typeof document !== "undefined") {
    document.body.style.overflow = "";
  }
});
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
        Sy<span class="text-lime">A</span>
      </RouterLink>

      <!-- Desktop Nav -->
      <nav aria-label="Primary" class="hidden items-center gap-8 md:flex">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="text-sm font-medium transition-colors hover:text-lime"
          :class="
            isActive(item.name)
              ? 'text-lime underline underline-offset-8 decoration-2'
              : 'text-ink-light/75'
          "
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <!-- Desktop Actions (Borderless minimal text) -->
      <div class="hidden items-center gap-5 md:flex">
        <a
          :href="profile.cvUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 font-mono text-xs font-medium text-ink-light/80 transition-colors hover:text-lime"
        >
          <span>{{ t("nav.cv") }}</span>
          <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <button
          type="button"
          data-testid="lang-toggle"
          :aria-label="`Switch language, current ${locale.toUpperCase()}`"
          class="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs tracking-wider uppercase transition-colors"
          @click="toggleLocale"
        >
          <span
            :class="
              locale === 'en'
                ? 'font-semibold text-lime'
                : 'text-ink-muted hover:text-ink-light'
            "
            >EN</span
          >
          <span class="text-white/25" aria-hidden="true">/</span>
          <span
            :class="
              locale === 'id'
                ? 'font-semibold text-lime'
                : 'text-ink-muted hover:text-ink-light'
            "
            >ID</span
          >
        </button>
      </div>

      <!-- Mobile Controls: Borderless EN ID text + Asymmetric 3-stripe hamburger -->
      <div class="flex items-center gap-5 md:hidden">
        <button
          type="button"
          data-testid="lang-toggle-mobile"
          :aria-label="`Switch language, current ${locale.toUpperCase()}`"
          class="inline-flex h-10 cursor-pointer items-center gap-1.5 font-mono text-xs tracking-wider uppercase"
          @click="toggleLocale"
        >
          <span
            :class="
              locale === 'en' ? 'font-semibold text-lime' : 'text-ink-muted'
            "
            >EN</span
          >
          <span class="text-white/25" aria-hidden="true">/</span>
          <span
            :class="
              locale === 'id' ? 'font-semibold text-lime' : 'text-ink-muted'
            "
            >ID</span
          >
        </button>

        <button
          type="button"
          data-testid="mobile-menu-toggle"
          class="group inline-flex h-10 w-10 cursor-pointer flex-col items-end justify-center gap-[5px] text-ink-light transition-colors hover:text-lime"
          :aria-expanded="mobileOpen"
          :aria-label="mobileOpen ? t('nav.closeMenu') : t('nav.menu')"
          @click="mobileOpen = !mobileOpen"
        >
          <span
            class="block h-[2px] w-6 rounded-full bg-current transition-all duration-200"
          />
          <span
            class="block h-[2px] w-4 rounded-full bg-lime transition-all duration-200 group-hover:w-6"
          />
          <span
            class="block h-[2px] w-5 rounded-full bg-current transition-all duration-200 group-hover:w-6"
          />
        </button>
      </div>
    </div>

    <!-- Mobile Right Slide-Over Drawer (media1 editorial style) -->
    <Teleport to="body">
      <Transition name="drawer-backdrop">
        <div
          v-if="mobileOpen"
          class="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm md:hidden"
          aria-hidden="true"
          @click="mobileOpen = false"
        />
      </Transition>

      <Transition name="drawer-panel">
        <aside
          v-if="mobileOpen"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          class="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col justify-between bg-canvas px-6 py-5 text-ink-light shadow-2xl md:hidden"
        >
          <!-- Drawer Top Bar -->
          <div>
            <div
              class="flex items-center justify-between border-b border-white/10 pb-4"
            >
              <RouterLink
                to="/"
                class="font-display text-xl font-extrabold tracking-tight text-ink-light"
                @click="mobileOpen = false"
              >
                Sy<span class="text-lime">A</span>
              </RouterLink>

              <button
                type="button"
                :aria-label="t('nav.closeMenu')"
                class="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-ink-light transition-colors hover:text-lime"
                @click="mobileOpen = false"
              >
                <X class="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <!-- Big Editorial Nav Links with border-b & diagonal arrow -->
            <nav aria-label="Mobile" class="mt-4 flex flex-col">
              <RouterLink
                v-for="item in drawerItems"
                :key="item.to"
                :to="item.to"
                class="group flex items-center gap-3 border-b border-white/10 py-5 font-display text-3xl font-bold tracking-tight transition-colors"
                :class="
                  isActive(item.name)
                    ? 'text-lime'
                    : 'text-ink-light hover:text-lime'
                "
                @click="mobileOpen = false"
              >
                <span>{{ item.label }}</span>
                <ArrowUpRight
                  class="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  :class="
                    isActive(item.name)
                      ? 'text-lime'
                      : 'text-ink-muted group-hover:text-lime'
                  "
                  aria-hidden="true"
                />
              </RouterLink>
            </nav>
          </div>

          <!-- Drawer Bottom CTA + Socials -->
          <div class="border-t border-white/10 pt-5">
            <a
              :href="profile.cvUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-lime px-6 font-semibold text-ink-dark transition-colors hover:bg-lime-bright"
            >
              <span>{{ t("cta.downloadCv") }}</span>
              <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
            </a>

            <div
              class="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-xs text-ink-muted"
            >
              <a
                v-for="social in profile.socials.slice(0, 4)"
                :key="social.name"
                :href="social.url"
                target="_blank"
                rel="noopener noreferrer"
                class="transition-colors hover:text-lime"
              >
                {{ social.name }}
              </a>
            </div>
            <p class="mt-3 text-center font-mono text-[11px] text-ink-muted/70">
              {{ t("footer.rights") }}
            </p>
          </div>
        </aside>
      </Transition>
    </Teleport>
  </header>
</template>
