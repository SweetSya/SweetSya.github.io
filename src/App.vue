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

function refreshAos() {
  if (typeof window === "undefined") return;
  clearTimeout(aosRefreshTimer);
  nextTick(() => {
    aosRefreshTimer = setTimeout(() => {
      AOS.refreshHard();
    }, 260);
  });
}

watch(locale, () => {
  applyDocumentTitle(route);
});

watch(
  () => route.fullPath,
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
      <RouterView v-slot="{ Component }">
        <Transition name="page-fade" mode="out-in" @after-enter="refreshAos">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    <AppFooter />
  </div>
</template>
