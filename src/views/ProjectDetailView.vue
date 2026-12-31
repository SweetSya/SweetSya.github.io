<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Globe,
  Lock,
} from "lucide-vue-next";
import ProjectGallery from "@/components/ProjectGallery.vue";
import CtaBanner from "@/components/CtaBanner.vue";
import { useLocale } from "@/composables/useLocale.js";
import {
  getProjectBySlug,
  getAdjacentProjects,
} from "@/data/projects.js";

const route = useRoute();
const { t, pick } = useLocale();

const project = computed(() => getProjectBySlug(route.params.slug));
const adjacent = computed(() => getAdjacentProjects(route.params.slug));
const hasPublicLinks = computed(
  () =>
    Boolean(project.value?.links?.web) || Boolean(project.value?.links?.github),
);
</script>

<template>
  <div class="pt-28 sm:pt-32">
    <!-- Invalid Slug Recovery State -->
    <section
      v-if="!project"
      class="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8"
    >
      <p class="font-display text-6xl font-extrabold text-lime tabular-nums">
        404
      </p>
      <h1 class="font-display mt-4 text-3xl font-bold uppercase sm:text-4xl">
        {{ t("detail.notFoundTitle") }}
      </h1>
      <p class="mt-3 max-w-md text-ink-muted">
        {{ t("detail.notFoundDesc") }}
      </p>
      <RouterLink
        to="/projects"
        class="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-lime px-6 py-2.5 text-sm font-semibold text-ink-dark transition-colors hover:bg-lime-bright"
      >
        <ArrowLeft class="h-4 w-4" aria-hidden="true" />
        <span>{{ t("detail.backToProjects") }}</span>
      </RouterLink>
    </section>

    <!-- Project Case Study -->
    <article v-else>
      <section class="mx-auto max-w-7xl px-5 pb-12 sm:px-8 lg:px-12">
        <!-- Back Link -->
        <RouterLink
          to="/projects"
          data-aos="fade-right"
          class="inline-flex items-center gap-2 font-mono text-xs text-ink-muted transition-colors hover:text-lime"
        >
          <ArrowLeft class="h-4 w-4" aria-hidden="true" />
          <span>{{ t("detail.backToProjects") }}</span>
        </RouterLink>

        <!-- Header -->
        <div
          class="mt-6 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end"
        >
          <div class="max-w-3xl">
            <div
              data-aos="fade-up"
              class="flex flex-wrap items-center gap-2.5"
            >
              <span
                class="rounded-full bg-lime px-3.5 py-1 font-mono text-xs font-semibold text-ink-dark"
              >
                {{ pick(project.status) }}
              </span>
              <span class="font-mono text-xs text-ink-muted tabular-nums">
                {{ project.year }}
              </span>
              <span class="font-mono text-xs text-ink-muted">
                · {{ pick(project.role) }}
              </span>
            </div>

            <h1
              data-aos="fade-up"
              data-aos-delay="70"
              class="font-display mt-4 text-3xl font-extrabold leading-tight text-ink-light sm:text-5xl lg:text-6xl"
            >
              {{ project.title }}
            </h1>
            <p
              data-aos="fade-up"
              data-aos-delay="130"
              class="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              {{ pick(project.summary) }}
            </p>
          </div>

          <!-- Conditional External Links (NEVER rendered for zstow / flowtomasi / slik-reader) -->
          <div
            data-aos="fade-left"
            data-aos-delay="120"
            class="flex flex-wrap items-center gap-3"
          >
            <a
              v-if="project.links.web"
              data-testid="external-project-link"
              :href="project.links.web"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink-dark transition-colors hover:bg-lime-bright"
            >
              <Globe class="h-4 w-4" aria-hidden="true" />
              <span>{{ t("detail.visitLive") }}</span>
              <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              v-if="project.links.github"
              data-testid="external-project-link"
              :href="project.links.github"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-ink-light transition-colors hover:border-lime hover:text-lime"
            >
              <Github class="h-4 w-4" aria-hidden="true" />
              <span>{{ t("detail.viewGithub") }}</span>
              <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
            </a>

            <span
              v-if="!hasPublicLinks"
              class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface px-4 py-2.5 font-mono text-xs text-ink-muted"
            >
              <Lock class="h-3.5 w-3.5 text-lime" aria-hidden="true" />
              <span>{{ t("detail.privateNote") }}</span>
            </span>
          </div>
        </div>

        <!-- Gallery -->
        <div data-aos="fade-up" data-aos-delay="80" class="mt-10">
          <h2 class="sr-only">{{ t("detail.gallery") }}</h2>
          <ProjectGallery :images="project.images" :title="project.title" />
        </div>

        <!-- Overview, Architecture Highlights & Stack -->
        <div
          class="mt-14 grid grid-cols-1 gap-10 border-t border-white/10 pt-12 lg:grid-cols-12"
        >
          <div class="space-y-10 lg:col-span-8">
            <div data-aos="fade-up">
              <h2 class="font-display text-2xl font-bold uppercase text-ink-light">
                {{ t("detail.overview") }}<span class="text-lime">.</span>
              </h2>
              <p
                class="mt-4 max-w-3xl text-base leading-relaxed text-ink-light/85 sm:text-lg"
              >
                {{ pick(project.description) }}
              </p>
            </div>

            <div>
              <h2
                data-aos="fade-right"
                class="font-display text-2xl font-bold uppercase text-ink-light"
              >
                {{ t("detail.highlights") }}<span class="text-lime">.</span>
              </h2>
              <ul class="mt-5 space-y-3.5">
                <li
                  v-for="(point, idx) in pick(project.highlights)"
                  :key="idx"
                  data-aos="fade-up"
                  :data-aos-delay="idx * 70"
                  class="flex items-start gap-3 rounded-xl border border-white/10 bg-surface p-4 text-sm leading-relaxed text-ink-light/90 sm:text-base"
                >
                  <CheckCircle2
                    class="mt-0.5 h-5 w-5 shrink-0 text-lime"
                    aria-hidden="true"
                  />
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>
          </div>

          <aside data-aos="fade-left" class="lg:col-span-4">
            <div class="rounded-2xl border border-white/10 bg-surface p-6 sm:p-7">
              <h2 class="font-display text-lg font-bold uppercase text-lime">
                {{ t("detail.techStack") }}
              </h2>
              <ul class="mt-4 flex flex-wrap gap-2">
                <li
                  v-for="tech in project.stack"
                  :key="tech"
                  class="rounded-lg border border-white/10 bg-canvas px-3 py-1.5 font-mono text-xs text-ink-light"
                >
                  {{ tech }}
                </li>
              </ul>
            </div>
          </aside>
        </div>

        <!-- Prev / Next Navigation -->
        <nav
          v-if="adjacent.prev && adjacent.next"
          aria-label="Adjacent projects"
          class="mt-16 grid grid-cols-1 gap-4 border-t border-white/10 pt-10 sm:grid-cols-2"
        >
          <RouterLink
            :to="{ name: 'project-detail', params: { slug: adjacent.prev.slug } }"
            data-aos="fade-right"
            class="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-surface p-5 transition-colors hover:border-lime/60"
          >
            <div class="min-w-0">
              <span class="font-mono text-xs text-ink-muted">
                {{ t("detail.prevProject") }}
              </span>
              <p
                class="font-display mt-1 truncate text-lg font-bold text-ink-light transition-colors group-hover:text-lime"
              >
                {{ adjacent.prev.title }}
              </p>
            </div>
            <ArrowLeft
              class="h-5 w-5 shrink-0 text-ink-muted transition-colors group-hover:text-lime"
              aria-hidden="true"
            />
          </RouterLink>

          <RouterLink
            :to="{ name: 'project-detail', params: { slug: adjacent.next.slug } }"
            data-aos="fade-left"
            class="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-surface p-5 text-right transition-colors hover:border-lime/60"
          >
            <ArrowRight
              class="h-5 w-5 shrink-0 text-ink-muted transition-colors group-hover:text-lime"
              aria-hidden="true"
            />
            <div class="min-w-0">
              <span class="font-mono text-xs text-ink-muted">
                {{ t("detail.nextProject") }}
              </span>
              <p
                class="font-display mt-1 truncate text-lg font-bold text-ink-light transition-colors group-hover:text-lime"
              >
                {{ adjacent.next.title }}
              </p>
            </div>
          </RouterLink>
        </nav>
      </section>

      <CtaBanner />
    </article>
  </div>
</template>
