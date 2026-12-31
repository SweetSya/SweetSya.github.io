<script setup>
import { watch } from "vue";
import { useRoute } from "vue-router";
import AppNavbar from "@/components/AppNavbar.vue";
import AppFooter from "@/components/AppFooter.vue";
import { useLocale } from "@/composables/useLocale.js";
import { applyDocumentTitle } from "@/router/index.js";

const route = useRoute();
const { locale } = useLocale();

watch(locale, () => {
  applyDocumentTitle(route);
});
</script>

<template>
  <div class="flex min-h-screen flex-col bg-canvas text-ink-light">
    <AppNavbar />
    <main class="flex-1">
      <RouterView v-slot="{ Component }">
        <Transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    <AppFooter />
  </div>
</template>
