<script setup>
import { ArrowUpRight } from "lucide-vue-next";
import { useLocale } from "@/composables/useLocale.js";

defineProps({
  project: {
    type: Object,
    required: true,
  },
  variant: {
    type: String,
    default: "grid",
    validator: (v) => ["bento", "grid"].includes(v),
  },
});

const { pick } = useLocale();
</script>

<template>
  <!-- Bento Showcase Variant (HomeView) — clean borderless visual -->
  <article
    v-if="variant === 'bento'"
    class="group relative h-full overflow-hidden rounded-xl bg-canvas"
  >
    <RouterLink
      :to="{ name: 'project-detail', params: { slug: project.slug } }"
      class="block h-full w-full"
    >
      <div
        class="relative aspect-[16/10] h-full w-full overflow-hidden bg-canvas md:aspect-auto"
      >
        <img
          :src="project.images[0]"
          :alt="project.title"
          loading="lazy"
          class="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />

        <div
          class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent transition-opacity duration-300"
        />

        <span
          class="absolute top-3.5 right-3.5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-lime text-ink-dark opacity-90 shadow-md transition-transform duration-200 group-hover:scale-105 group-hover:opacity-100"
          aria-hidden="true"
        >
          <ArrowUpRight class="h-5 w-5" />
        </span>

        <div class="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <div class="flex flex-wrap items-center gap-2">
            <span
              class="rounded-full bg-canvas/85 px-2.5 py-0.5 font-mono text-[11px] font-medium text-lime backdrop-blur-sm"
            >
              {{ pick(project.status) }}
            </span>
            <span class="font-mono text-xs text-ink-light/75 tabular-nums">
              {{ project.year }}
            </span>
          </div>
          <h3
            class="font-display mt-2 text-xl font-bold leading-tight text-ink-light transition-colors group-hover:text-lime sm:text-2xl"
          >
            {{ project.title }}
          </h3>
          <p class="mt-1.5 line-clamp-2 text-sm text-ink-light/80">
            {{ pick(project.summary) }}
          </p>
        </div>
      </div>
    </RouterLink>
  </article>

  <!-- Editorial Flat Variant (ProjectsView) — border-b only, unified canvas -->
  <article
    v-else
    class="group flex flex-col border-b border-white/10 pb-7 transition-colors duration-200 hover:border-lime/50"
  >
    <RouterLink
      :to="{ name: 'project-detail', params: { slug: project.slug } }"
      class="flex h-full flex-col"
    >
      <div class="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-canvas">
        <img
          :src="project.images[0]"
          :alt="project.title"
          loading="lazy"
          class="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span
          class="absolute top-3 left-3 rounded-full bg-canvas/85 px-3 py-1 font-mono text-[11px] font-medium text-lime backdrop-blur-sm"
        >
          {{ pick(project.status) }}
        </span>
        <span
          class="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-canvas/85 text-ink-light transition-colors duration-200 group-hover:bg-lime group-hover:text-ink-dark"
          aria-hidden="true"
        >
          <ArrowUpRight class="h-4 w-4" />
        </span>
      </div>

      <div class="flex flex-1 flex-col pt-5">
        <div
          class="flex items-center justify-between font-mono text-xs text-ink-muted tabular-nums"
        >
          <span>{{ project.year }}</span>
          <span>{{ project.images.length }} screens</span>
        </div>
        <h3
          class="font-display mt-2 text-xl font-bold leading-snug text-ink-light transition-colors group-hover:text-lime"
        >
          {{ project.title }}
        </h3>
        <p class="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-muted">
          {{ pick(project.summary) }}
        </p>

        <ul class="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
          <li
            v-for="tech in project.stack.slice(0, 4)"
            :key="tech"
            class="border-b border-white/15 pb-0.5 font-mono text-[11px] text-ink-light/80"
          >
            {{ tech }}
          </li>
          <li
            v-if="project.stack.length > 4"
            class="font-mono text-[11px] text-ink-muted"
          >
            +{{ project.stack.length - 4 }}
          </li>
        </ul>
      </div>
    </RouterLink>
  </article>
</template>
