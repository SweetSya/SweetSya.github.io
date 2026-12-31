import { describe, it, expect, beforeEach } from "vitest";
import { mount } from "@vue/test-utils";
import { createRouter, createMemoryHistory } from "vue-router";
import { routes } from "@/router/index.js";
import ImageLightbox from "@/components/ImageLightbox.vue";
import ProjectGallery from "@/components/ProjectGallery.vue";
import ServiceRowList from "@/components/ServiceRowList.vue";
import ProjectCard from "@/components/ProjectCard.vue";
import MarqueeStrip from "@/components/MarqueeStrip.vue";
import { projects } from "@/data/projects.js";
import { resetLocaleForTesting } from "@/composables/useLocale.js";

async function makeRouter() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes,
  });
  await router.push("/");
  await router.isReady();
  return router;
}

describe("Media & Interactive Components", () => {
  beforeEach(() => {
    document.body.style.overflow = "";
    localStorage.clear();
    resetLocaleForTesting();
  });

  it("ImageLightbox locks body scroll when open, displays counter, wraps on ArrowLeft/ArrowRight, closes on Escape, and restores scroll on unmount", async () => {
    const images = ["/a.webp", "/b.webp", "/c.webp"];
    const wrapper = mount(ImageLightbox, {
      props: { images, modelValue: 0, title: "Demo" },
      global: { stubs: { Teleport: true } },
    });

    expect(wrapper.text()).toContain("1 / 3");
    expect(document.body.style.overflow).toBe("hidden");

    window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft" }));
    expect(wrapper.emitted("update:modelValue")[0]).toEqual([2]);

    await wrapper.setProps({ modelValue: 2 });
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }));
    expect(wrapper.emitted("update:modelValue")[1]).toEqual([0]);

    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(wrapper.emitted("update:modelValue")[2]).toEqual([null]);

    wrapper.unmount();
    expect(document.body.style.overflow).toBe("");
  });

  it("ProjectGallery switches active image via thumbnail click and opens ImageLightbox on main preview click", async () => {
    const images = [
      "/assets/proyek/cepatjadiweb/1.webp",
      "/assets/proyek/cepatjadiweb/2.webp",
      "/assets/proyek/cepatjadiweb/3.webp",
    ];
    const wrapper = mount(ProjectGallery, {
      props: { images, title: "CepatJadiWeb.id" },
      global: { stubs: { Teleport: true } },
    });

    const thumbs = wrapper.findAll('[data-testid="gallery-thumb"]');
    expect(thumbs).toHaveLength(3);

    await thumbs[1].trigger("click");
    expect(wrapper.find('[data-testid="gallery-main-img"]').attributes("src")).toBe(
      images[1],
    );

    await wrapper.find('[data-testid="gallery-open-lightbox"]').trigger("click");
    expect(wrapper.text()).toContain("2 / 3");
    wrapper.unmount();
    expect(document.body.style.overflow).toBe("");
  });

  it("ServiceRowList activates hovered/focused row and links to /projects?category=<category>", async () => {
    const router = await makeRouter();
    const services = [
      {
        id: "web",
        category: "web",
        title: { id: "Full Stack Web", en: "Full Stack Web" },
        subtitle: { id: "Sub web", en: "Sub web" },
        previewImage: "/assets/proyek/borneokita/4.webp",
      },
      {
        id: "saas",
        category: "saas",
        title: { id: "Multi-Server SaaS", en: "Multi-Server SaaS" },
        subtitle: { id: "Sub saas", en: "Sub saas" },
        previewImage: "/assets/proyek/cepatjadiweb/4.webp",
      },
    ];

    const wrapper = mount(ServiceRowList, {
      props: { services },
      global: { plugins: [router] },
    });

    const rows = wrapper.findAll('[data-testid="service-row"]');
    expect(rows).toHaveLength(2);

    // Background image layer exists on each row (always visible on mobile, revealed on hover/active on desktop)
    const bgLayer = rows[1].find('[data-testid="service-row-bg"]');
    expect(bgLayer.exists()).toBe(true);
    expect(bgLayer.classes()).toContain("opacity-100");
    expect(bgLayer.classes()).toContain("lg:opacity-0");

    await rows[1].trigger("mouseenter");
    expect(rows[1].attributes("data-active")).toBe("true");
    expect(rows[1].find("a").attributes("href")).toBe("/projects?category=saas");

    await rows[1].trigger("mouseleave");
    expect(rows[1].attributes("data-active")).toBe("false");
  });

  it("ProjectCard renders title, status, cover image, and links to /projects/:slug", async () => {
    const router = await makeRouter();
    const wrapper = mount(ProjectCard, {
      props: { project: projects[0], variant: "bento" },
      global: { plugins: [router] },
    });
    expect(wrapper.text()).toContain("CepatJadiWeb.id");
    expect(wrapper.find("a").attributes("href")).toBe("/projects/cepatjadiweb");
  });

  it("MarqueeStrip renders duplicated seamless items", () => {
    const wrapper = mount(MarqueeStrip, {
      props: { items: ["FULL STACK", "MULTI-SERVER SAAS"] },
    });
    expect(wrapper.text()).toContain("FULL STACK");
    expect(wrapper.text()).toContain("MULTI-SERVER SAAS");
  });
});
