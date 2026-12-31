import { describe, it, expect, beforeEach } from "vitest";
import { mount } from "@vue/test-utils";
import { createRouter, createMemoryHistory } from "vue-router";
import { routes } from "@/router/index.js";
import HomeView from "@/views/HomeView.vue";
import { resetLocaleForTesting, useLocale } from "@/composables/useLocale.js";

async function mountHome() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes,
  });
  await router.push("/");
  await router.isReady();
  return mount(HomeView, {
    global: { plugins: [router] },
  });
}

describe("HomeView (Das Grüne Adaptation)", () => {
  beforeEach(() => {
    localStorage.clear();
    resetLocaleForTesting();
  });

  it("renders dark hero with DecryptedText headline, blue-highlighted Sultan Hakim Herrysan intro, badges, hero-art.webp, and CTA to /projects", async () => {
    const wrapper = await mountHome();
    expect(wrapper.text()).toContain("MEMBANGUN");
    expect(wrapper.text()).toContain("SOLUSI DIGITAL");
    const nameHighlight = wrapper.find('[data-testid="hero-name-highlight"]');
    expect(nameHighlight.exists()).toBe(true);
    expect(nameHighlight.text()).toContain("Sultan Hakim Herrysan");
    expect(wrapper.text()).toContain("Full Stack Engineer");
    expect(wrapper.text()).toContain("Founder @ CepatJadiWeb.id");
    expect(wrapper.text()).toContain("EC002026004069");
    expect(
      wrapper.find('img[src="/assets/hero-art.webp"]').exists(),
    ).toBe(true);
    const links = wrapper.findAll("a").map((a) => a.attributes("href"));
    expect(links).toContain("/projects");
    wrapper.unmount();
  });

  it("renders MarqueeStrip, 4 interactive ServiceRowList rows, editorial statement block, Best Projects bento, and CtaBanner", async () => {
    const wrapper = await mountHome();
    expect(wrapper.findAll('[data-testid="service-row"]')).toHaveLength(4);
    expect(wrapper.find('[data-testid="statement-block"]').exists()).toBe(true);
    expect(wrapper.findAll('[data-testid="bento-item"]').length).toBeGreaterThanOrEqual(5);
    expect(wrapper.text()).toContain("MARI DISKUSIKAN");
    wrapper.unmount();
  });

  it("filters Best Projects bento when clicking category filter pills", async () => {
    const wrapper = await mountHome();
    const saasBtn = wrapper.find('[data-testid="home-filter-saas"]');
    expect(saasBtn.exists()).toBe(true);
    await saasBtn.trigger("click");

    const items = wrapper.findAll('[data-testid="bento-item"]');
    expect(items).toHaveLength(1);
    expect(items[0].text()).toContain("CepatJadiWeb.id");
    wrapper.unmount();
  });

  it("updates DecryptedText hero headline and statement block immediately on locale switch", async () => {
    const wrapper = await mountHome();
    const { setLocale } = useLocale();
    expect(wrapper.text()).toContain("MEMBANGUN");
    expect(wrapper.text()).toContain("TEKNOLOGI BUKAN");

    setLocale("en");
    await wrapper.vm.$nextTick();

    expect(wrapper.text()).toContain("BUILDING");
    expect(wrapper.text()).toContain("DIGITAL SYSTEMS");
    expect(wrapper.text()).toContain("A PROBLEM-SOLVING");
    wrapper.unmount();
  });
});
