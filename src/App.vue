<script setup>
import { watch, nextTick, onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import AOS from "aos";
import AppNavbar from "@/components/AppNavbar.vue";
import AppFooter from "@/components/AppFooter.vue";
import { useLocale } from "@/composables/useLocale.js";
import { applyDocumentTitle } from "@/router/index.js";

const route = useRoute();
const { locale } = useLocale();
let aosRefreshTimer = null;

function snapToTop() {
  if (typeof window === "undefined" || route.hash) return;
  try {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  } catch {
    window.scrollTo(0, 0);
  }
}

function refreshAos() {
  if (typeof window === "undefined") return;
  clearTimeout(aosRefreshTimer);
  nextTick(() => {
    aosRefreshTimer = setTimeout(() => {
      AOS.refreshHard();
    }, 300);
  });
}

watch(locale, () => {
  applyDocumentTitle(route);
});

watch(
  () => route.path,
  () => {
    refreshAos();
  },
);

onMounted(() => {
  refreshAos();
});

onUnmounted(() => {
  clearTimeout(aosRefreshTimer);
});
</script>

<template>
  <div class="flex min-h-screen flex-col bg-canvas text-ink-light">
    <AppNavbar />
    <main class="flex-1">
      <RouterView v-slot="{ Component, route: currentRoute }">
        <Transition
          name="page-fade"
          mode="out-in"
          @before-enter="snapToTop"
          @after-enter="refreshAos"
        >
          <component :is="Component" :key="currentRoute.path" />
        </Transition>
      </RouterView>
    </main>
    <AppFooter />
  </div>
</template>
