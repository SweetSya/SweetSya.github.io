<script setup>
import { computed, watch, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import AOS from "aos";
import ProjectCard from "@/components/ProjectCard.vue";
import CtaBanner from "@/components/CtaBanner.vue";
import { useLocale } from "@/composables/useLocale.js";
import { projects, projectCategories } from "@/data/projects.js";

const route = useRoute();
const router = useRouter();
const { t, pick } = useLocale();

const validCategoryIds = new Set(projectCategories.map((c) => c.id));

const activeCategory = computed(() => {
  const q = route.query.category;
  return typeof q === "string" && validCategoryIds.has(q) ? q : "all";
});

const filteredProjects = computed(() => {
  if (activeCategory.value === "all") return projects;
  return projects.filter((p) => p.category === activeCategory.value);
});

watch(activeCategory, () => {
  nextTick(() => {
    AOS.refreshHard();
  });
});

function selectCategory(categoryId) {
  if (categoryId === "all") {
    router.replace({ name: "projects", query: {} });
  } else {
    router.replace({ name: "projects", query: { category: categoryId } });
  }
}

function countFor(categoryId) {
  if (categoryId === "all") return projects.length;
  return projects.filter((p) => p.category === categoryId).length;
}
</script>

<template>
  <div class="pt-28 sm:pt-32">
    <section class="mx-auto max-w-7xl px-5 pb-12 sm:px-8 lg:px-12">
      <!-- Page Header -->
      <div
        class="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end"
      >
        <div class="max-w-2xl">
          <h1
            data-aos="fade-right"
            class="font-display text-[2rem] font-extrabold uppercase leading-[0.98] text-ink-light sm:text-5xl lg:text-6xl"
          >
            {{ t("projectsPage.title") }}<span class="text-lime">.</span>
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="80"
            class="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {{ t("projectsPage.subtitle") }}
          </p>
        </div>

        <p
          data-aos="fade-left"
          class="font-mono text-sm text-lime tabular-nums"
        >
          {{ filteredProjects.length }} {{ t("projectsPage.countSuffix") }}
        </p>
      </div>

      <!-- Category Filter Pills -->
      <div data-aos="fade-up" class="mt-8 flex flex-wrap gap-2">
        <button
          v-for="cat in projectCategories"
          :key="cat.id"
          type="button"
          :data-testid="`projects-filter-${cat.id}`"
          class="inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-medium transition-colors"
          :class="
            activeCategory === cat.id
              ? 'border-lime bg-lime text-ink-dark'
              : 'border-white/15 bg-transparent text-ink-light/85 hover:border-lime/60 hover:text-lime'
          "
          @click="selectCategory(cat.id)"
        >
          <span>{{ pick(cat.label) }}</span>
          <span class="tabular-nums opacity-75">
            ({{ countFor(cat.id) }})
          </span>
        </button>
      </div>

      <!-- Projects Grid -->
      <div
        v-if="filteredProjects.length"
        class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <div
          v-for="(project, idx) in filteredProjects"
          :key="project.slug"
          data-testid="project-grid-item"
          data-aos="fade-up"
          :data-aos-delay="(idx % 3) * 70"
          class="flex"
        >
          <ProjectCard :project="project" variant="grid" class="w-full" />
        </div>
      </div>

      <p
        v-else
        class="mt-16 rounded-2xl border border-white/10 bg-surface py-16 text-center text-ink-muted"
      >
        {{ t("projectsPage.empty") }}
      </p>
    </section>

    <CtaBanner />
  </div>
</template>
