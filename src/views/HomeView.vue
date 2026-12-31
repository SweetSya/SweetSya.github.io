<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Award, Briefcase, Code2 } from "lucide-vue-next";
import DecryptedText from "@/components/DecryptedText.vue";
import MarqueeStrip from "@/components/MarqueeStrip.vue";
import ServiceRowList from "@/components/ServiceRowList.vue";
import ProjectCard from "@/components/ProjectCard.vue";
import CtaBanner from "@/components/CtaBanner.vue";
import { useLocale } from "@/composables/useLocale.js";
import { projects, projectCategories } from "@/data/projects.js";

const { t, pick } = useLocale();
const rootEl = ref(null);
const activeCategory = ref("all");

const homeCategories = computed(() =>
  projectCategories.filter((cat) =>
    ["all", "saas", "mobile", "ai", "web"].includes(cat.id),
  ),
);

const heroHighlights = computed(() => projects.slice(0, 3));

const displayedProjects = computed(() => {
  if (activeCategory.value === "all") {
    return projects.filter((p) => p.featured).slice(0, 5);
  }
  return projects.filter((p) => p.category === activeCategory.value).slice(0, 5);
});

function bentoSpanClass(index, total) {
  if (total === 5) {
    if (index === 0) return "md:col-span-4";
    if (index === 1) return "md:col-span-2";
    return "md:col-span-2";
  }
  if (total === 1) return "md:col-span-6";
  if (total === 2) return "md:col-span-3";
  if (total === 3) return "md:col-span-2";
  return "md:col-span-3";
}

let gsapCtx = null;

onMounted(() => {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function" ||
    !rootEl.value
  ) {
    return;
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  gsap.registerPlugin(ScrollTrigger);

  gsapCtx = gsap.context(() => {
    gsap.from(".hero-reveal", {
      y: 14,
      duration: 0.5,
      stagger: 0.06,
      ease: "power3.out",
      clearProps: "transform",
    });

    gsap.utils.toArray(".section-reveal").forEach((el) => {
      gsap.from(el, {
        y: 20,
        duration: 0.55,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    });
  }, rootEl.value);
});

onUnmounted(() => {
  if (gsapCtx) {
    gsapCtx.revert();
    gsapCtx = null;
  }
});
</script>

<template>
  <div ref="rootEl">
    <!-- 1. WHITE-ON-BLACK HERO WITH CYAN ACCENTS & DECRYPTED TEXT -->
    <section
      class="relative overflow-x-clip bg-canvas pt-24 pb-14 text-ink-light sm:pt-28 sm:pb-20"
    >
      <div class="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <!-- Giant 2-Line Display Headline + Inline Visual Pill -->
        <div class="hero-reveal">
          <div class="flex flex-wrap items-center justify-between gap-4 sm:gap-6">
            <h1
              class="font-display text-[1.85rem] font-extrabold uppercase leading-[0.95] tracking-[-0.035em] text-ink-light sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.6rem]"
            >
              <DecryptedText
                :text="t('hero.line1')"
                animate-on="inViewHover"
                effect="scramble"
                :sequential="true"
                reveal-direction="start"
                :speed="45"
                :max-iterations="10"
                :hover-radius="100"
                scramble-color="#61f5e1"
              />
            </h1>

            <!-- Inline Editorial Pill -->
            <RouterLink
              to="/projects"
              :aria-label="t('hero.exploreProjects')"
              class="group relative hidden h-14 w-44 shrink-0 items-center overflow-hidden rounded-full border border-white/25 bg-surface lg:inline-flex lg:h-[4.25rem] lg:w-56"
            >
              <img
                src="/assets/hero-art.webp"
                alt=""
                aria-hidden="true"
                class="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-110"
              />
              <span
                class="absolute left-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-lime text-ink-dark transition-transform duration-200 group-hover:scale-105 lg:h-12 lg:w-12"
              >
                <ArrowUpRight class="h-5 w-5" aria-hidden="true" />
              </span>
            </RouterLink>
          </div>

          <div
            class="mt-2 grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-8"
          >
            <p
              class="font-display text-[1.85rem] font-extrabold uppercase leading-[0.95] tracking-[-0.035em] text-ink-light sm:text-5xl md:text-6xl lg:col-span-7 lg:text-[4rem] xl:text-[4.6rem]"
            >
              <DecryptedText
                :text="t('hero.line2')"
                parent-class-name="!inline"
                animate-on="inViewHover"
                effect="scramble"
                :sequential="true"
                reveal-direction="start"
                :speed="45"
                :max-iterations="10"
                :hover-radius="100"
                scramble-color="#61f5e1"
              /><span class="text-lime">.</span>
            </p>
            <p
              class="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base lg:col-span-5 lg:justify-self-end"
            >
              {{ t("hero.introLead")
              }}<span
                data-testid="hero-name-highlight"
                class="font-semibold text-lime"
                ><DecryptedText
                  :text="t('hero.introName')"
                  animate-on="inViewHover"
                  effect="scramble"
                  :sequential="true"
                  reveal-direction="start"
                  :speed="35"
                  :hover-radius="80"
                  scramble-color="#f5f5f5"
              /></span>{{ t("hero.introMid")
              }}<strong class="font-semibold text-ink-light">{{
                t("hero.introRole")
              }}</strong
              >{{ t("hero.introTail") }}
            </p>
          </div>
        </div>

        <!-- Credential Pills + Hairline Rule -->
        <div
          class="hero-reveal mt-8 flex flex-wrap items-center gap-2.5 border-t border-white/12 pt-5"
        >
          <span
            class="inline-flex items-center gap-1.5 rounded-full border border-lime/45 bg-lime/10 px-4 py-1.5 font-mono text-xs font-semibold text-lime"
          >
            <Code2 class="h-3.5 w-3.5" aria-hidden="true" />
            <span>{{ t("hero.badgeRole") }}</span>
          </span>

          <a
            href="https://cepatjadiweb.id/"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-surface/80 px-4 py-1.5 font-mono text-xs font-medium text-ink-light transition-colors hover:border-lime hover:text-lime"
          >
            <Briefcase class="h-3.5 w-3.5 text-lime" aria-hidden="true" />
            <span>{{ t("hero.badgeFounder") }}</span>
          </a>

          <RouterLink
            to="/about"
            class="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-surface/80 px-4 py-1.5 font-mono text-xs font-medium text-ink-light transition-colors hover:border-lime hover:text-lime"
          >
            <Award class="h-3.5 w-3.5 text-lime" aria-hidden="true" />
            <span>{{ t("hero.badgePatent") }}</span>
          </RouterLink>
        </div>

        <!-- Centerpiece Rounded Artwork Card + Oversized Corner Arrow CTA -->
        <div class="hero-reveal relative mt-10">
          <!-- Signature Circular Arrow Button Overlapping Top-Right -->
          <RouterLink
            to="/projects"
            :aria-label="t('hero.exploreProjects')"
            class="group absolute -top-7 right-6 z-20 inline-flex h-20 w-20 items-center justify-center rounded-full border-2 border-lime bg-canvas text-lime ring-8 ring-canvas transition-all duration-300 hover:scale-105 hover:bg-lime hover:text-ink-dark sm:right-10 sm:h-24 sm:w-24"
          >
            <ArrowUpRight
              class="h-9 w-9 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-11 sm:w-11"
              aria-hidden="true"
            />
          </RouterLink>

          <div
            class="relative overflow-hidden rounded-[2rem] border border-white/12 bg-surface shadow-[0_24px_60px_rgba(0,0,0,0.45)] md:rounded-[2.75rem]"
          >
            <img
              src="/assets/hero-art.webp"
              alt="Abstract 3D sculptural engineering centerpiece for Sultan Herrysan portfolio"
              class="h-[280px] w-full object-cover sm:h-[400px] lg:h-[480px]"
            />
            <div
              class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
            />

            <!-- Quick-Jump Featured Work Strip -->
            <div
              class="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 sm:inset-x-8 sm:bottom-7"
            >
              <div class="flex flex-wrap items-center gap-2">
                <span
                  class="mr-1 font-mono text-[11px] font-medium uppercase tracking-wider text-lime"
                >
                  {{ t("hero.featuredLabel") }}
                </span>
                <RouterLink
                  v-for="item in heroHighlights"
                  :key="item.slug"
                  :to="{ name: 'project-detail', params: { slug: item.slug } }"
                  class="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-canvas/85 px-3.5 py-1.5 text-xs font-medium text-ink-light backdrop-blur-md transition-colors hover:border-lime hover:bg-lime hover:text-ink-dark"
                >
                  <span>{{ item.title.split("—")[0].trim() }}</span>
                  <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. KINETIC MARQUEE BAND -->
    <MarqueeStrip :items="t('marquee')" />

    <!-- 3. INTERACTIVE CAPABILITIES ("WHAT I BUILD .") -->
    <section
      id="services"
      class="section-reveal mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div
        class="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
      >
        <div class="max-w-xl">
          <h2
            class="font-display text-2xl font-extrabold uppercase tracking-tight text-ink-light sm:text-4xl lg:text-5xl"
          >
            <DecryptedText
              :text="t('services.heading')"
              parent-class-name="!inline"
              animate-on="inViewHover"
              effect="scramble"
              :sequential="true"
              reveal-direction="start"
              :speed="36"
              :hover-radius="90"
              scramble-color="#61f5e1"
            /><span class="text-lime">.</span>
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {{ t("services.subtitle") }}
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          <RouterLink
            v-for="cat in homeCategories.filter((c) => c.id !== 'all')"
            :key="cat.id"
            :to="{ name: 'projects', query: { category: cat.id } }"
            class="rounded-full border border-white/15 px-4 py-1.5 font-mono text-xs text-ink-light/85 transition-colors hover:border-lime hover:text-lime"
          >
            {{ pick(cat.label) }}
          </RouterLink>
        </div>
      </div>

      <ServiceRowList :services="t('services.items')" />
    </section>

    <!-- 4. EDITORIAL STATEMENT BLOCK -->
    <section
      data-testid="statement-block"
      class="section-reveal mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-12 lg:py-10"
    >
      <div
        class="rounded-[2rem] border border-white/10 bg-surface px-6 py-12 text-center sm:px-12 sm:py-16 lg:px-20 lg:py-24"
      >
        <p
          class="font-display mx-auto max-w-5xl text-2xl font-bold uppercase leading-[1.28] tracking-tight text-ink-light sm:text-4xl lg:text-5xl"
        >
          <span>{{ t("statement.part1") }}</span>
          <span
            class="mx-2 inline-block h-7 w-16 overflow-hidden rounded-full border border-white/20 align-middle sm:h-10 sm:w-24"
            aria-hidden="true"
          >
            <img
              src="/assets/hero-art.webp"
              alt=""
              loading="lazy"
              class="h-full w-full object-cover"
            />
          </span>
          <span>{{ t("statement.part2") }}</span>
          {{ " " }}
          <br class="hidden sm:inline" />
          <span>{{ t("statement.part3") }}</span>
          <span
            class="mx-2 inline-flex h-8 w-12 items-center justify-center rounded-full bg-lime align-middle text-ink-dark sm:h-11 sm:w-16"
            aria-hidden="true"
          >
            <ArrowUpRight class="h-5 w-5 sm:h-6 sm:w-6" />
          </span>
          <span>{{ t("statement.part4") }}</span>
          {{ " " }}
          <br class="hidden sm:inline" />
          <span>{{ t("statement.part5") }}</span>
          <span
            class="mx-2 inline-block h-7 w-16 overflow-hidden rounded-full border border-lime/50 align-middle sm:h-10 sm:w-24"
            aria-hidden="true"
          >
            <img
              src="/assets/proyek/cepatjadiweb/1.webp"
              alt=""
              loading="lazy"
              class="h-full w-full object-cover object-top"
            />
          </span>
          <span class="text-lime">{{ t("statement.part6") }}</span>
        </p>
      </div>
    </section>

    <!-- 5. BEST PROJECTS BENTO GRID -->
    <section
      class="section-reveal mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div
        class="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
      >
        <div>
          <h2
            class="font-display text-2xl font-extrabold uppercase tracking-tight text-ink-light sm:text-4xl lg:text-5xl"
          >
            <DecryptedText
              :text="t('bestProjects.heading')"
              parent-class-name="!inline"
              animate-on="inViewHover"
              effect="scramble"
              :sequential="true"
              reveal-direction="start"
              :speed="36"
              :hover-radius="90"
              scramble-color="#61f5e1"
            /><span class="text-lime">.</span>
          </h2>
        </div>
        <p class="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
          {{ t("bestProjects.subtitle") }}
        </p>
      </div>

      <!-- Category Filter Pills -->
      <div class="mb-8 flex flex-wrap gap-2">
        <button
          v-for="cat in homeCategories"
          :key="cat.id"
          type="button"
          :data-testid="`home-filter-${cat.id}`"
          class="cursor-pointer rounded-full border px-4 py-2 font-mono text-xs font-medium transition-colors"
          :class="
            activeCategory === cat.id
              ? 'border-lime bg-lime text-ink-dark'
              : 'border-white/15 bg-transparent text-ink-light/80 hover:border-lime/60 hover:text-lime'
          "
          @click="activeCategory = cat.id"
        >
          {{ pick(cat.label) }}
        </button>
      </div>

      <!-- Asymmetric 2+3 Bento Grid -->
      <div class="grid grid-cols-1 gap-5 md:grid-cols-6">
        <div
          v-for="(project, idx) in displayedProjects"
          :key="project.slug"
          data-testid="bento-item"
          :class="bentoSpanClass(idx, displayedProjects.length)"
        >
          <ProjectCard :project="project" variant="bento" />
        </div>
      </div>

      <div class="mt-10 flex justify-center">
        <RouterLink
          to="/projects"
          class="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-ink-light transition-colors hover:border-lime hover:bg-lime hover:text-ink-dark"
        >
          <span>{{ t("bestProjects.viewAll") }}</span>
          <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
        </RouterLink>
      </div>
    </section>

    <!-- 6. CTA BANNER -->
    <CtaBanner />
  </div>
</template>
