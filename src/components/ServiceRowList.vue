<script setup>
import { ref } from "vue";
import { ArrowUpRight } from "lucide-vue-next";
import { useLocale } from "@/composables/useLocale.js";

defineProps({
  services: {
    type: Array,
    required: true,
  },
});

const { pick } = useLocale();
const activeIndex = ref(null);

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
      data-aos="fade-up"
      :data-aos-delay="idx * 80"
      class="group relative overflow-hidden bg-transparent transition-colors duration-300"
      @mouseenter="activeIndex = idx"
      @mouseleave="activeIndex = null"
      @focusin="activeIndex = idx"
      @focusout="activeIndex = null"
    >
      <!-- Full-bleed darkened background preview: visible from start on mobile, revealed on hover/focus on desktop -->
      <div
        v-if="service.previewImage"
        data-testid="service-row-bg"
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 overflow-hidden opacity-100 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100"
        :class="activeIndex === idx ? 'lg:opacity-100' : ''"
      >
        <img
          :src="service.previewImage"
          alt=""
          loading="lazy"
          class="h-full w-full scale-105 object-cover object-center transition-transform duration-700 ease-out group-hover:scale-100"
        />
        <!-- Dark overlay so foreground text keeps strong contrast -->
        <div
          class="absolute inset-0 bg-gradient-to-r from-canvas/92 via-canvas/82 to-canvas/65"
        />
      </div>

      <RouterLink
        :to="{ name: 'projects', query: { category: service.category } }"
        class="relative z-10 flex items-center justify-between gap-4 px-5 py-7 sm:px-7 sm:py-9"
      >
        <div class="min-w-0 flex-1 pr-2">
          <div class="flex items-center gap-3">
            <h3
              class="font-display text-2xl font-bold tracking-tight text-ink-light transition-colors duration-200 sm:text-3xl md:text-4xl lg:text-ink-muted lg:group-hover:text-ink-light lg:group-focus-within:text-ink-light"
              :class="activeIndex === idx ? 'lg:!text-ink-light' : ''"
            >
              {{ resolveText(service.title) }}
            </h3>
            <span
              class="h-2.5 w-2.5 shrink-0 rounded-full bg-lime opacity-100 transition-opacity duration-200 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100"
              :class="activeIndex === idx ? 'lg:opacity-100' : ''"
              aria-hidden="true"
            />
          </div>
          <p
            class="mt-2 max-w-xl text-sm text-ink-light/85 transition-colors duration-200 sm:text-base lg:text-ink-muted/80 lg:group-hover:text-ink-light/90 lg:group-focus-within:text-ink-light/90"
            :class="activeIndex === idx ? 'lg:!text-ink-light/90' : ''"
          >
            {{ resolveText(service.subtitle) }}
          </p>
        </div>

        <!-- Right Arrow Box -->
        <span
          class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-lime/50 bg-lime text-ink-dark transition-all duration-200 sm:h-14 sm:w-14 lg:border-white/15 lg:bg-transparent lg:text-ink-muted lg:group-hover:border-lime lg:group-hover:bg-lime lg:group-hover:text-ink-dark lg:group-focus-within:border-lime lg:group-focus-within:bg-lime lg:group-focus-within:text-ink-dark"
          :class="
            activeIndex === idx
              ? 'lg:!border-lime lg:!bg-lime lg:!text-ink-dark'
              : ''
          "
          aria-hidden="true"
        >
          <ArrowUpRight class="h-6 w-6" />
        </span>
      </RouterLink>
    </div>
  </div>
</template>
