<script setup>
import { ref, watch } from "vue";
import { Maximize2, ChevronLeft, ChevronRight } from "lucide-vue-next";
import ImageLightbox from "@/components/ImageLightbox.vue";
import { useLocale } from "@/composables/useLocale.js";

const props = defineProps({
  images: {
    type: Array,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
});

const { t } = useLocale();
const activeIndex = ref(0);
const lightboxIndex = ref(null);

watch(
  () => props.images,
  () => {
    activeIndex.value = 0;
    lightboxIndex.value = null;
  },
);

function step(delta) {
  if (!props.images.length) return;
  activeIndex.value =
    (activeIndex.value + delta + props.images.length) % props.images.length;
}
</script>

<template>
  <div class="space-y-4">
    <!-- Active Featured Frame -->
    <div
      class="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface"
    >
      <button
        type="button"
        data-testid="gallery-open-lightbox"
        :aria-label="`${t('detail.openFullscreen')} (${activeIndex + 1} / ${images.length})`"
        class="block w-full cursor-zoom-in text-left"
        @click="lightboxIndex = activeIndex"
      >
        <div
          class="flex max-h-[560px] min-h-[260px] w-full items-center justify-center bg-canvas/80 p-2 sm:min-h-[420px] sm:p-4"
        >
          <img
            data-testid="gallery-main-img"
            :src="images[activeIndex]"
            :alt="`${title} — screenshot ${activeIndex + 1}`"
            class="max-h-[520px] w-auto max-w-full rounded-xl object-contain"
          />
        </div>
      </button>

      <!-- Overlay Controls -->
      <div
        class="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between"
      >
        <span
          class="rounded-full border border-white/15 bg-canvas/85 px-3 py-1 font-mono text-xs text-lime tabular-nums backdrop-blur-sm"
        >
          {{ activeIndex + 1 }} / {{ images.length }}
        </span>

        <div class="pointer-events-auto flex items-center gap-2">
          <button
            v-if="images.length > 1"
            type="button"
            aria-label="Previous screenshot"
            class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-canvas/85 text-ink-light backdrop-blur-sm transition-colors hover:border-lime hover:text-lime"
            @click="step(-1)"
          >
            <ChevronLeft class="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            v-if="images.length > 1"
            type="button"
            aria-label="Next screenshot"
            class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-canvas/85 text-ink-light backdrop-blur-sm transition-colors hover:border-lime hover:text-lime"
            @click="step(1)"
          >
            <ChevronRight class="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            :aria-label="t('detail.openFullscreen')"
            class="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-lime px-3.5 text-xs font-semibold text-ink-dark transition-colors hover:bg-lime-bright"
            @click="lightboxIndex = activeIndex"
          >
            <Maximize2 class="h-3.5 w-3.5" aria-hidden="true" />
            <span class="hidden sm:inline">{{ t("detail.openFullscreen") }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Thumbnail Strip -->
    <div
      v-if="images.length > 1"
      class="flex gap-2.5 overflow-x-auto pb-2"
      role="list"
    >
      <button
        v-for="(img, idx) in images"
        :key="img"
        type="button"
        data-testid="gallery-thumb"
        :aria-label="`Select screenshot ${idx + 1}`"
        :aria-current="activeIndex === idx ? 'true' : undefined"
        class="relative h-20 w-32 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 bg-surface transition-all"
        :class="
          activeIndex === idx
            ? 'border-lime opacity-100'
            : 'border-white/10 opacity-60 hover:opacity-95'
        "
        @click="activeIndex = idx"
      >
        <img
          :src="img"
          :alt="`${title} thumbnail ${idx + 1}`"
          loading="lazy"
          class="h-full w-full object-cover object-top"
        />
      </button>
    </div>

    <ImageLightbox
      v-model="lightboxIndex"
      :images="images"
      :title="title"
    />
  </div>
</template>
