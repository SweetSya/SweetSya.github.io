<script setup>
defineProps({
  items: {
    type: Array,
    required: true,
  },
});
</script>

<template>
  <div
    class="overflow-hidden border-y border-white/10 bg-canvas py-4 select-none"
    aria-hidden="true"
  >
    <div class="animate-marquee flex items-center gap-8">
      <template v-for="repeat in 2" :key="repeat">
        <div
          v-for="(item, idx) in items"
          :key="`${repeat}-${idx}`"
          class="flex shrink-0 items-center gap-8"
        >
          <span
            class="font-display text-xl font-extrabold uppercase tracking-tight text-lime sm:text-2xl"
          >
            {{ item }}
          </span>
          <svg
            class="h-4 w-4 shrink-0 text-lime"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path
              d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z"
            />
          </svg>
        </div>
      </template>
    </div>
  </div>
</template>
