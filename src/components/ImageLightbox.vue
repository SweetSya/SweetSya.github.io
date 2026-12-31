<script setup>
import { watch, onMounted, onUnmounted } from "vue";
import { X, ChevronLeft, ChevronRight } from "lucide-vue-next";

const props = defineProps({
  images: {
    type: Array,
    required: true,
  },
  modelValue: {
    type: Number,
    default: null,
  },
  title: {
    type: String,
    default: "Project image",
  },
});

const emit = defineEmits(["update:modelValue"]);

let touchStartX = null;

function isOpen() {
  return props.modelValue !== null && props.images.length > 0;
}

function close() {
  emit("update:modelValue", null);
}

function prev() {
  if (!isOpen()) return;
  const nextIndex =
    (props.modelValue - 1 + props.images.length) % props.images.length;
  emit("update:modelValue", nextIndex);
}

function next() {
  if (!isOpen()) return;
  const nextIndex = (props.modelValue + 1) % props.images.length;
  emit("update:modelValue", nextIndex);
}

function handleKeydown(event) {
  if (!isOpen()) return;
  if (event.key === "Escape") {
    close();
  } else if (event.key === "ArrowLeft") {
    prev();
  } else if (event.key === "ArrowRight") {
    next();
  }
}

function handleTouchStart(event) {
  touchStartX = event.touches?.[0]?.clientX ?? null;
}

function handleTouchEnd(event) {
  if (touchStartX === null) return;
  const endX = event.changedTouches?.[0]?.clientX ?? touchStartX;
  const delta = endX - touchStartX;
  touchStartX = null;
  if (Math.abs(delta) > 45) {
    if (delta > 0) prev();
    else next();
  }
}

function syncBodyScroll(val) {
  if (typeof document === "undefined") return;
  document.body.style.overflow = val !== null ? "hidden" : "";
}

watch(
  () => props.modelValue,
  (val) => {
    syncBodyScroll(val);
  },
  { immediate: true },
);

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
  syncBodyScroll(null);
});
</script>

<template>
  <Teleport to="body">
    <div
      v-if="modelValue !== null && images.length > 0"
      role="dialog"
      aria-modal="true"
      :aria-label="`${title} gallery image ${modelValue + 1} of ${images.length}`"
      class="fixed inset-0 z-[100] flex flex-col bg-black/95 p-4 backdrop-blur-md sm:p-6"
      @click.self="close"
      @touchstart.passive="handleTouchStart"
      @touchend.passive="handleTouchEnd"
    >
      <!-- Top Bar -->
      <div class="mx-auto flex w-full max-w-6xl items-center justify-between">
        <span class="font-mono text-sm text-lime tabular-nums">
          {{ modelValue + 1 }} / {{ images.length }}
        </span>
        <button
          type="button"
          aria-label="Close lightbox"
          class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-surface text-ink-light transition-colors hover:border-lime hover:text-lime"
          @click="close"
        >
          <X class="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <!-- Center Image + Controls -->
      <div
        class="relative mx-auto flex w-full max-w-6xl flex-1 items-center justify-center py-4"
        @click.self="close"
      >
        <button
          v-if="images.length > 1"
          type="button"
          aria-label="Previous image"
          class="absolute left-0 z-10 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-canvas/85 text-ink-light transition-colors hover:border-lime hover:bg-lime hover:text-ink-dark sm:left-2"
          @click.stop="prev"
        >
          <ChevronLeft class="h-6 w-6" aria-hidden="true" />
        </button>

        <img
          :src="images[modelValue]"
          :alt="`${title} — screenshot ${modelValue + 1}`"
          class="max-h-[80vh] max-w-full rounded-xl object-contain shadow-2xl"
        />

        <button
          v-if="images.length > 1"
          type="button"
          aria-label="Next image"
          class="absolute right-0 z-10 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-canvas/85 text-ink-light transition-colors hover:border-lime hover:bg-lime hover:text-ink-dark sm:right-2"
          @click.stop="next"
        >
          <ChevronRight class="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
    </div>
  </Teleport>
</template>
