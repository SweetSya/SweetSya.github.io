import { describe, it, expect, beforeEach, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { createRouter, createMemoryHistory } from "vue-router";
import { routes } from "@/router/index.js";
import AboutView from "@/views/AboutView.vue";
import ProjectsView from "@/views/ProjectsView.vue";
import ProjectDetailView from "@/views/ProjectDetailView.vue";
import ContactView from "@/views/ContactView.vue";
import { resetLocaleForTesting } from "@/composables/useLocale.js";

async function mountViewAt(component, path) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes,
  });
  await router.push(path);
  await router.isReady();
  return mount(component, {
    global: {
      plugins: [router],
      stubs: { Teleport: true },
    },
  });
}

describe("Secondary Views (About, Projects, Detail, Contact)", () => {
  beforeEach(() => {
    localStorage.clear();
    resetLocaleForTesting();
  });

  it("AboutView renders all 6 LinkedIn/CV work experiences, education, Kemenkumham patent, and categorized skills", async () => {
    const wrapper = await mountViewAt(AboutView, "/about");
    expect(wrapper.findAll('[data-testid="experience-item"]')).toHaveLength(6);
    expect(wrapper.text()).toContain("CepatJadiWeb.id");
    expect(wrapper.text()).toContain("PT Citilink Indonesia");
    expect(wrapper.text()).toContain("PT Java Consulting Indonesia");
    expect(wrapper.text()).toContain("ISO 27001");
    expect(wrapper.text()).toContain("PT Karunia Multifinance");
    expect(wrapper.text()).toContain("Ruangguru");
    expect(wrapper.text()).toContain("Universitas Dinamika Surabaya");
    expect(wrapper.text()).toContain("EC002026004069");
    expect(wrapper.findAll('[data-testid="skill-category"]')).toHaveLength(4);
    wrapper.unmount();
  });

  it("ProjectsView renders all 13 projects by default, filters on ?category=saas, and falls back to 'all' on ?category=unknown", async () => {
    const allWrap = await mountViewAt(ProjectsView, "/projects");
    expect(allWrap.findAll('[data-testid="project-grid-item"]')).toHaveLength(
      13,
    );
    allWrap.unmount();

    const saasWrap = await mountViewAt(ProjectsView, "/projects?category=saas");
    const saasCards = saasWrap.findAll('[data-testid="project-grid-item"]');
    expect(saasCards).toHaveLength(1);
    expect(saasCards[0].text()).toContain("CepatJadiWeb.id");
    saasWrap.unmount();

    const fallbackWrap = await mountViewAt(
      ProjectsView,
      "/projects?category=unknown",
    );
    expect(
      fallbackWrap.findAll('[data-testid="project-grid-item"]'),
    ).toHaveLength(13);
    fallbackWrap.unmount();
  });

  it("ProjectDetailView enforces privacy on zstow (5 images, 0 external links), shows live details on cepatjadiweb, and recovers cleanly on invalid slug", async () => {
    const zstowWrap = await mountViewAt(ProjectDetailView, "/projects/zstow");
    expect(zstowWrap.text()).toContain("ZSTow");
    expect(zstowWrap.text()).toContain("Laravel Reverb");
    expect(zstowWrap.findAll('[data-testid="gallery-thumb"]')).toHaveLength(5);
    expect(zstowWrap.findAll('[data-testid="external-project-link"]')).toHaveLength(
      0,
    );
    expect(zstowWrap.html()).not.toMatch(/zerosevenlink/i);
    zstowWrap.unmount();

    const cjwWrap = await mountViewAt(
      ProjectDetailView,
      "/projects/cepatjadiweb",
    );
    expect(cjwWrap.text()).toContain("CepatJadiWeb.id");
    expect(cjwWrap.text()).toContain("Cron Sync");
    expect(cjwWrap.text()).toContain("SFTP");
    expect(cjwWrap.findAll('[data-testid="gallery-thumb"]')).toHaveLength(6);
    const extLinks = cjwWrap.findAll('[data-testid="external-project-link"]');
    expect(extLinks).toHaveLength(1);
    expect(extLinks[0].attributes("href")).toBe("https://cepatjadiweb.id/");
    cjwWrap.unmount();

    const badWrap = await mountViewAt(
      ProjectDetailView,
      "/projects/nonexistent-slug",
    );
    expect(badWrap.text()).toContain("Proyek Tidak Ditemukan");
    expect(
      badWrap.findAll("a").some((a) => a.attributes("href") === "/projects"),
    ).toBe(true);
    badWrap.unmount();
  });

  it("ContactView copies email with feedback, renders social rows, and builds mailto draft", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    const wrapper = await mountViewAt(ContactView, "/contact");
    expect(wrapper.text()).toContain("herrysans12@gmail.com");
    expect(
      wrapper.findAll('[data-testid="social-row"]').length,
    ).toBeGreaterThanOrEqual(4);

    await wrapper.find('[data-testid="copy-email-btn"]').trigger("click");
    expect(writeText).toHaveBeenCalledWith("herrysans12@gmail.com");
    expect(wrapper.text()).toContain("Email Tersalin!");

    await wrapper.find('input[name="name"]').setValue("Budi Santoso");
    await wrapper.find('input[name="topic"]').setValue("SaaS Platform");
    await wrapper.find('textarea[name="message"]').setValue("Halo Sultan Herrysan");
    const mailtoHref = wrapper
      .find('[data-testid="mailto-link"]')
      .attributes("href");
    expect(mailtoHref).toContain("mailto:herrysans12@gmail.com");
    expect(mailtoHref).toContain("Budi%20Santoso");
    expect(mailtoHref).toContain("SaaS%20Platform");
    expect(mailtoHref).toContain("Halo%20Sultan%20Herrysan");
    expect(mailtoHref).not.toContain("+");
    wrapper.unmount();
  });

  it("ContactView does not show copied confirmation when Clipboard API is unavailable", async () => {
    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    });

    const wrapper = await mountViewAt(ContactView, "/contact");
    await wrapper.find('[data-testid="copy-email-btn"]').trigger("click");
    expect(wrapper.text()).not.toContain("Email Tersalin!");
    expect(wrapper.text()).toContain("Salin Email");
    wrapper.unmount();
  });
});
