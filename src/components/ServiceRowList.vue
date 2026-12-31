<script setup>
import { ref } from "vue";
import { ArrowUpRight } from "lucide-vue-next";
import { useLocale } from "@/composables/useLocale.js";

const props = defineProps({
  services: {
    type: Array,
    required: true,
  },
});

const { pick } = useLocale();
const activeIndex = ref(props.services.length > 1 ? 1 : 0);

function resolveText(value) {
  return typeof value === "string" ? value : pick(value);
}
</script>

<template>
  <div class="divide-y divide-white/10 border-y border-white/10">
    <div
      v-for="(service, idx) in services"
      :key="service.id"
      data-testid="service-row"
      :data-active="activeIndex === idx ? 'true' : 'false'"
      class="group relative transition-colors duration-300"
      :class="
        activeIndex === idx
          ? 'bg-surface'
          : 'bg-transparent hover:bg-surface/60'
      "
      @mouseenter="activeIndex = idx"
      @focusin="activeIndex = idx"
    >
      <RouterLink
        :to="{ name: 'projects', query: { category: service.category } }"
        class="relative flex items-center justify-between gap-4 px-4 py-6 sm:px-6 sm:py-8"
      >
        <div class="min-w-0 flex-1 pr-2">
          <div class="flex items-center gap-3">
            <h3
              class="font-display text-2xl font-bold tracking-tight transition-colors duration-200 sm:text-3xl md:text-4xl"
              :class="
                activeIndex === idx ? 'text-ink-light' : 'text-ink-muted'
              "
            >
              {{ resolveText(service.title) }}
            </h3>
            <span
              v-if="activeIndex === idx"
              class="h-2.5 w-2.5 shrink-0 rounded-full bg-lime"
              aria-hidden="true"
            />
          </div>
          <p
            class="mt-2 max-w-xl text-sm transition-colors duration-200 sm:text-base"
            :class="
              activeIndex === idx ? 'text-ink-light/75' : 'text-ink-muted/75'
            "
          >
            {{ resolveText(service.subtitle) }}
          </p>
        </div>

        <!-- Floating preview thumbnail on desktop matching Das Grüne hover card -->
        <div
          v-if="service.previewImage"
          class="pointer-events-none hidden shrink-0 transition-all duration-300 lg:block"
          :class="
            activeIndex === idx
              ? 'translate-y-0 scale-100 opacity-100'
              : 'translate-y-2 scale-95 opacity-0'
          "
        >
          <div
            class="h-24 w-40 overflow-hidden rounded-2xl border-2 border-lime/70 bg-canvas shadow-[0_14px_32px_rgba(0,0,0,0.55)]"
          >
            <img
              :src="service.previewImage"
              :alt="resolveText(service.title)"
              loading="lazy"
              class="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <!-- Right Arrow Box -->
        <span
          class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-200 sm:h-14 sm:w-14"
          :class="
            activeIndex === idx
              ? 'bg-lime text-ink-dark'
              : 'border border-white/15 text-ink-muted group-hover:border-lime/50 group-hover:text-lime'
          "
          aria-hidden="true"
        >
          <ArrowUpRight class="h-6 w-6" />
        </span>
      </RouterLink>
    </div>
  </div>
</template>
