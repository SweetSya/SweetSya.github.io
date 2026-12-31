<script setup>
import { ArrowUpRight, Award, Download, ShieldCheck } from "lucide-vue-next";
import CtaBanner from "@/components/CtaBanner.vue";
import { useLocale } from "@/composables/useLocale.js";
import { profile } from "@/data/profile.js";
import { experiences } from "@/data/experience.js";
import { skillCategories } from "@/data/skills.js";

const { t, pick } = useLocale();
</script>

<template>
  <div class="pt-28 sm:pt-32">
    <!-- Hero / Bio Section -->
    <section class="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-8">
          <h1
            data-aos="fade-right"
            class="font-display text-[1.65rem] font-extrabold uppercase leading-[0.98] text-ink-light sm:text-5xl lg:text-6xl"
          >
            {{ t("about.title") }}<span class="text-lime">.</span>
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="80"
            class="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {{ t("about.subtitle") }}
          </p>
        </div>

        <div
          data-aos="fade-left"
          data-aos-delay="120"
          class="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end"
        >
          <a
            :href="profile.cvUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink-dark transition-colors hover:bg-lime-bright"
          >
            <Download class="h-4 w-4" aria-hidden="true" />
            <span>{{ t("cta.downloadCv") }}</span>
          </a>
        </div>
      </div>

      <!-- Bio + Motto Strip -->
      <div
        class="mt-12 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 lg:grid-cols-12"
      >
        <div class="space-y-5 lg:col-span-7">
          <p
            v-for="(para, idx) in pick(profile.bio)"
            :key="idx"
            data-aos="fade-up"
            :data-aos-delay="idx * 90"
            class="max-w-2xl text-base leading-relaxed text-ink-light/85 sm:text-lg"
          >
            {{ para }}
          </p>
        </div>

        <div class="flex flex-col justify-between gap-6 lg:col-span-5">
          <blockquote
            data-aos="fade-left"
            class="rounded-2xl border border-white/10 bg-surface p-6 sm:p-8"
          >
            <p class="font-display text-xl font-bold leading-snug text-lime sm:text-2xl">
              “{{ pick(profile.motto) }}”
            </p>
            <footer class="mt-3 font-mono text-xs text-ink-muted">
              — {{ profile.fullName }} · {{ profile.location }}
            </footer>
          </blockquote>

          <div class="grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
            <div data-aos="fade-up" data-aos-delay="60">
              <p class="font-display text-3xl font-extrabold text-lime tabular-nums">
                13+
              </p>
              <p class="mt-1 text-xs text-ink-muted">
                {{ t("about.statsProjects") }}
              </p>
            </div>
            <div data-aos="fade-up" data-aos-delay="130">
              <p class="font-display text-3xl font-extrabold text-ink-light tabular-nums">
                6
              </p>
              <p class="mt-1 text-xs text-ink-muted">
                {{ t("about.statsExperience") }}
              </p>
            </div>
            <div data-aos="fade-up" data-aos-delay="200">
              <p class="font-display text-3xl font-extrabold text-ink-light tabular-nums">
                1
              </p>
              <p class="mt-1 text-xs text-ink-muted">
                {{ t("about.statsPatent") }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Work Experience Timeline -->
    <section
      class="border-t border-white/10 bg-surface/40 py-16 lg:py-24"
    >
      <div class="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <h2
          data-aos="fade-right"
          class="font-display text-2xl font-extrabold uppercase text-ink-light sm:text-4xl lg:text-5xl"
        >
          {{ t("about.experienceHeading") }}<span class="text-lime">.</span>
        </h2>

        <div class="mt-10 divide-y divide-white/10 border-y border-white/10">
          <article
            v-for="(exp, idx) in experiences"
            :key="exp.id"
            data-testid="experience-item"
            data-aos="fade-up"
            :data-aos-delay="Math.min(idx * 60, 180)"
            class="grid grid-cols-1 gap-4 py-8 transition-colors hover:bg-surface/70 sm:px-4 lg:grid-cols-12 lg:gap-8"
          >
            <div class="lg:col-span-4">
              <p class="font-mono text-xs font-medium text-lime tabular-nums">
                {{ pick(exp.period) }}
              </p>
              <a
                :href="exp.url"
                target="_blank"
                rel="noopener noreferrer"
                class="group mt-2 inline-flex items-center gap-1.5 font-display text-xl font-bold text-ink-light transition-colors hover:text-lime sm:text-2xl"
              >
                <span>{{ exp.company }}</span>
                <ArrowUpRight
                  class="h-4 w-4 text-ink-muted transition-colors group-hover:text-lime"
                  aria-hidden="true"
                />
              </a>
              <p class="mt-1 text-sm font-medium text-ink-light/90">
                {{ pick(exp.role) }}
              </p>
              <p class="mt-1 font-mono text-xs text-ink-muted">
                {{ pick(exp.type) }}
              </p>
            </div>

            <div class="lg:col-span-8">
              <ul class="space-y-2.5 text-sm leading-relaxed text-ink-light/85 sm:text-base">
                <li
                  v-for="(bullet, bIdx) in pick(exp.bullets)"
                  :key="bIdx"
                  class="flex gap-3"
                >
                  <span
                    class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime"
                    aria-hidden="true"
                  />
                  <span>{{ bullet }}</span>
                </li>
              </ul>

              <p
                v-if="exp.confidentialityNote"
                class="mt-4 inline-flex items-start gap-2 rounded-xl border border-white/10 bg-canvas px-3.5 py-2.5 font-mono text-xs text-ink-muted"
              >
                <ShieldCheck
                  class="mt-0.5 h-4 w-4 shrink-0 text-lime"
                  aria-hidden="true"
                />
                <span>
                  <strong class="text-ink-light"
                    >{{ t("about.confidentialityLabel") }}:</strong
                  >
                  {{ pick(exp.confidentialityNote) }}
                </span>
              </p>

              <ul class="mt-5 flex flex-wrap gap-2">
                <li
                  v-for="skill in exp.skills"
                  :key="skill"
                  class="rounded-full border border-white/12 bg-canvas px-3 py-1 font-mono text-xs text-ink-light/85"
                >
                  {{ skill }}
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Education & Honors (List Layout Matching Work Experience) -->
    <section class="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <h2
        data-aos="fade-right"
        class="font-display text-2xl font-extrabold uppercase text-ink-light sm:text-4xl lg:text-5xl"
      >
        {{ t("about.educationHeading") }}<span class="text-lime">.</span>
      </h2>

      <div class="mt-10 divide-y divide-white/10 border-y border-white/10">
        <!-- Education Rows -->
        <article
          v-for="(edu, idx) in profile.education"
          :key="edu.institution"
          data-testid="education-item"
          data-aos="fade-up"
          :data-aos-delay="idx * 70"
          class="grid grid-cols-1 gap-4 py-8 transition-colors hover:bg-surface/60 sm:px-4 lg:grid-cols-12 lg:gap-8"
        >
          <div class="lg:col-span-4">
            <p class="font-mono text-xs font-medium text-lime tabular-nums">
              {{ edu.period }}
            </p>
            <a
              :href="edu.url"
              target="_blank"
              rel="noopener noreferrer"
              class="group mt-2 inline-flex items-center gap-1.5 font-display text-xl font-bold text-ink-light transition-colors hover:text-lime sm:text-2xl"
            >
              <span>{{ edu.institution }}</span>
              <ArrowUpRight
                class="h-4 w-4 text-ink-muted transition-colors group-hover:text-lime"
                aria-hidden="true"
              />
            </a>
            <p class="mt-1 text-sm font-medium text-ink-light/90">
              {{ pick(edu.degree) }}
            </p>
          </div>

          <div class="flex items-center lg:col-span-8">
            <p class="text-sm leading-relaxed text-ink-light/85 sm:text-base">
              {{ pick(edu.summary) }}
            </p>
          </div>
        </article>

        <!-- Honors & Copyright Patent Rows -->
        <article
          v-for="(honor, idx) in profile.honors"
          :key="honor.code"
          data-testid="honor-item"
          data-aos="fade-up"
          :data-aos-delay="(idx + profile.education.length) * 70"
          class="grid grid-cols-1 gap-4 py-8 transition-colors hover:bg-surface/60 sm:px-4 lg:grid-cols-12 lg:gap-8"
        >
          <div class="lg:col-span-4">
            <span
              class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-semibold"
              :class="
                idx === 0
                  ? 'bg-lime text-ink-dark'
                  : 'border border-lime/40 bg-lime/10 text-lime'
              "
            >
              <Award class="h-3.5 w-3.5" aria-hidden="true" />
              <span>{{ honor.code }}</span>
            </span>
            <p class="mt-3 font-mono text-xs text-ink-muted">
              {{ pick(honor.issuer) }}
            </p>
          </div>

          <div class="lg:col-span-8">
            <h3 class="font-display text-xl font-bold text-ink-light sm:text-2xl">
              {{ pick(honor.title) }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-light/85 sm:text-base">
              {{ pick(honor.description) }}
            </p>
          </div>
        </article>
      </div>
    </section>

    <!-- Competency / Tech Stack Grid -->
    <section
      class="border-t border-white/10 bg-surface/35 py-16 lg:py-24"
    >
      <div class="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <h2
          data-aos="fade-right"
          class="font-display text-2xl font-extrabold uppercase text-ink-light sm:text-4xl lg:text-5xl"
        >
          {{ t("about.skillsHeading") }}<span class="text-lime">.</span>
        </h2>

        <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div
            v-for="(cat, idx) in skillCategories"
            :key="cat.id"
            data-testid="skill-category"
            data-aos="fade-up"
            :data-aos-delay="(idx % 2) * 100"
            class="rounded-2xl border border-white/10 bg-surface p-6 sm:p-8"
          >
            <h3 class="font-display text-xl font-bold text-lime">
              {{ pick(cat.title) }}
            </h3>
            <ul class="mt-5 flex flex-wrap gap-2.5">
              <li
                v-for="item in cat.items"
                :key="item.name"
                class="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-canvas px-3 py-2 text-sm text-ink-light"
              >
                <span
                  v-if="item.icon"
                  class="inline-flex h-6 w-6 items-center justify-center rounded-md bg-white p-0.5"
                >
                  <img
                    :src="item.icon"
                    :alt="item.name"
                    loading="lazy"
                    class="h-full w-full object-contain"
                  />
                </span>
                <span class="font-mono text-xs">{{ item.name }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <CtaBanner />
  </div>
</template>
