<script setup>
import { ref, computed } from "vue";
import { ArrowUpRight, Check, Copy, Download, Mail, Send } from "lucide-vue-next";
import { useLocale } from "@/composables/useLocale.js";
import { profile } from "@/data/profile.js";

const { t } = useLocale();

const copied = ref(false);
const senderName = ref("");
const topic = ref("");
const message = ref("");

let copyTimer = null;

async function copyEmail() {
  if (!navigator?.clipboard?.writeText) {
    copied.value = false;
    return;
  }
  try {
    await navigator.clipboard.writeText(profile.email);
    copied.value = true;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copied.value = false;
    }, 2500);
  } catch {
    copied.value = false;
  }
}

const mailtoHref = computed(() => {
  const subject = topic.value.trim()
    ? `[Portfolio] ${topic.value.trim()}`
    : "[Portfolio] Project Inquiry";
  const bodyLines = [
    senderName.value.trim() ? `From: ${senderName.value.trim()}` : "",
    message.value.trim(),
  ].filter(Boolean);

  const params = [
    `subject=${encodeURIComponent(subject)}`,
    `body=${encodeURIComponent(bodyLines.join("\n\n"))}`,
  ].join("&");
  return `mailto:${profile.email}?${params}`;
});
</script>

<template>
  <div class="pt-28 pb-20 sm:pt-32">
    <section class="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <!-- Left Column: Direct Contact & Email Copy -->
        <div class="lg:col-span-6">
          <div
            data-aos="fade-down"
            class="inline-flex items-center gap-2 rounded-full border border-lime/40 bg-lime/10 px-4 py-1.5 font-mono text-xs text-lime"
          >
            <span class="h-2 w-2 rounded-full bg-lime" aria-hidden="true" />
            <span>{{ t("contact.availability") }}</span>
          </div>

          <h1
            data-aos="fade-right"
            data-aos-delay="60"
            class="font-display mt-5 text-3xl font-extrabold uppercase leading-[0.98] text-ink-light sm:text-5xl xl:text-[3.5rem]"
          >
            {{ t("contact.title") }}<span class="text-lime">.</span>
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="110"
            class="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {{ t("contact.subtitle") }}
          </p>

          <!-- Email Highlight Block (border-b editorial style) -->
          <div
            data-aos="fade-up"
            data-aos-delay="150"
            class="mt-8 border-y border-white/10 py-6"
          >
            <p class="font-mono text-xs uppercase text-ink-muted">
              {{ t("contact.emailLabel") }}
            </p>
            <a
              :href="`mailto:${profile.email}`"
              class="mt-2 inline-flex items-center gap-2 break-all font-display text-xl font-bold text-ink-light transition-colors hover:text-lime sm:text-2xl"
            >
              <Mail class="h-5 w-5 shrink-0 text-lime" aria-hidden="true" />
              <span>{{ profile.email }}</span>
            </a>

            <div class="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                data-testid="copy-email-btn"
                class="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink-dark transition-colors hover:bg-lime-bright"
                @click="copyEmail"
              >
                <Check v-if="copied" class="h-4 w-4" aria-hidden="true" />
                <Copy v-else class="h-4 w-4" aria-hidden="true" />
                <span>{{
                  copied ? t("contact.copied") : t("contact.copyEmail")
                }}</span>
              </button>

              <a
                :href="profile.cvUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-ink-light transition-colors hover:border-lime hover:text-lime"
              >
                <Download class="h-4 w-4" aria-hidden="true" />
                <span>{{ t("cta.downloadCv") }}</span>
              </a>
            </div>
          </div>

          <!-- Social Rows -->
          <div class="mt-10">
            <h2
              data-aos="fade-right"
              class="font-display text-xl font-bold uppercase text-ink-light"
            >
              {{ t("contact.socialsHeading") }}<span class="text-lime">.</span>
            </h2>
            <div class="mt-4 divide-y divide-white/10 border-y border-white/10">
              <a
                v-for="(social, idx) in profile.socials"
                :key="social.name"
                data-testid="social-row"
                data-aos="fade-up"
                :data-aos-delay="idx * 60"
                :href="social.url"
                target="_blank"
                rel="noopener noreferrer"
                class="group flex items-center justify-between px-3 py-4 transition-colors hover:bg-surface"
              >
                <div>
                  <p
                    class="font-display text-lg font-bold text-ink-light transition-colors group-hover:text-lime"
                  >
                    {{ social.name }}
                  </p>
                  <p class="font-mono text-xs text-ink-muted">
                    {{ social.handle }}
                  </p>
                </div>
                <span
                  class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-ink-muted transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-ink-dark"
                  aria-hidden="true"
                >
                  <ArrowUpRight class="h-4 w-4" />
                </span>
              </a>
            </div>
          </div>
        </div>

        <!-- Right Column: Quick Mailto Message Composer (Borderless, underlined inputs) -->
        <div data-aos="fade-left" data-aos-delay="120" class="lg:col-span-6">
          <div class="border-t border-white/10 pt-8 lg:border-t-0 lg:pt-0">
            <h2 class="font-display text-2xl font-bold uppercase text-ink-light">
              {{ t("contact.formHeading") }}<span class="text-lime">.</span>
            </h2>

            <form class="mt-6 space-y-6" @submit.prevent>
              <div>
                <label
                  for="contact-name"
                  class="block font-mono text-xs uppercase text-ink-muted"
                >
                  {{ t("contact.nameLabel") }}
                </label>
                <input
                  id="contact-name"
                  v-model="senderName"
                  name="name"
                  type="text"
                  :placeholder="t('contact.namePlaceholder')"
                  class="mt-2 w-full border-b border-white/15 bg-transparent px-1 py-3 text-sm text-ink-light placeholder:text-ink-muted/60 transition-colors focus:border-lime focus:outline-none"
                />
              </div>

              <div>
                <label
                  for="contact-topic"
                  class="block font-mono text-xs uppercase text-ink-muted"
                >
                  {{ t("contact.topicLabel") }}
                </label>
                <input
                  id="contact-topic"
                  v-model="topic"
                  name="topic"
                  type="text"
                  :placeholder="t('contact.topicPlaceholder')"
                  class="mt-2 w-full border-b border-white/15 bg-transparent px-1 py-3 text-sm text-ink-light placeholder:text-ink-muted/60 transition-colors focus:border-lime focus:outline-none"
                />
              </div>

              <div>
                <label
                  for="contact-message"
                  class="block font-mono text-xs uppercase text-ink-muted"
                >
                  {{ t("contact.messageLabel") }}
                </label>
                <textarea
                  id="contact-message"
                  v-model="message"
                  name="message"
                  rows="5"
                  :placeholder="t('contact.messagePlaceholder')"
                  class="mt-2 w-full border-b border-white/15 bg-transparent px-1 py-3 text-sm text-ink-light placeholder:text-ink-muted/60 transition-colors focus:border-lime focus:outline-none"
                />
              </div>

              <a
                data-testid="mailto-link"
                :href="mailtoHref"
                class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold uppercase tracking-wide text-ink-dark transition-colors hover:bg-lime-bright"
              >
                <Send class="h-4 w-4" aria-hidden="true" />
                <span>{{ t("contact.sendEmail") }}</span>
              </a>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
