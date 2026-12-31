import { describe, it, expect, beforeEach } from "vitest";
import { mount } from "@vue/test-utils";
import { createRouter, createMemoryHistory } from "vue-router";
import App from "@/App.vue";
import { routes, applyDocumentTitle } from "@/router/index.js";
import { resetLocaleForTesting, useLocale } from "@/composables/useLocale.js";

async function mountAppAt(path = "/") {
  const router = createRouter({
    history: createMemoryHistory(),
    routes,
  });
  router.afterEach((to) => applyDocumentTitle(to));
  await router.push(path);
  await router.isReady();
  const wrapper = mount(App, {
    global: {
      plugins: [router],
    },
  });
  return { wrapper, router };
}

describe("Router & Global Chrome", () => {
  beforeEach(() => {
    localStorage.clear();
    resetLocaleForTesting();
    Object.defineProperty(window, "scrollY", { value: 0, writable: true });
  });

  it("renders AppNavbar in lime mode on '/' at top, and dark mode when landing directly on '/about' or '/projects/cepatjadiweb'", async () => {
    const home = await mountAppAt("/");
    expect(home.wrapper.find("header").attributes("data-theme")).toBe("lime");
    home.wrapper.unmount();

    const about = await mountAppAt("/about");
    expect(about.wrapper.find("header").attributes("data-theme")).toBe("dark");
    about.wrapper.unmount();

    const detail = await mountAppAt("/projects/cepatjadiweb");
    expect(detail.wrapper.find("header").attributes("data-theme")).toBe(
      "dark",
    );
    expect(document.title).toContain("CepatJadiWeb.id");
    detail.wrapper.unmount();
  });

  it("toggles locale via AppNavbar language button and updates labels reactively", async () => {
    const { wrapper } = await mountAppAt("/");
    const { locale } = useLocale();
    expect(locale.value).toBe("id");
    expect(wrapper.find("header").text()).toContain("Proyek");

    await wrapper.find('[data-testid="lang-toggle"]').trigger("click");
    expect(locale.value).toBe("en");
    expect(wrapper.find("header").text()).toContain("Projects");
    wrapper.unmount();
  });

  it("renders NotFoundView for unknown routes with recovery links to '/' and '/projects'", async () => {
    const { wrapper } = await mountAppAt("/some-missing-page");
    expect(wrapper.text()).toContain("404");
    const links = wrapper.findAll("a").map((a) => a.attributes("href"));
    expect(links).toContain("/");
    expect(links).toContain("/projects");
    wrapper.unmount();
  });

  it("adds rel='noopener noreferrer' to all target='_blank' links in AppNavbar and AppFooter", async () => {
    const { wrapper } = await mountAppAt("/");
    const externalLinks = wrapper.findAll('a[target="_blank"]');
    expect(externalLinks.length).toBeGreaterThan(0);
    for (const link of externalLinks) {
      expect(link.attributes("rel")).toContain("noopener");
      expect(link.attributes("rel")).toContain("noreferrer");
    }
    wrapper.unmount();
  });
});
