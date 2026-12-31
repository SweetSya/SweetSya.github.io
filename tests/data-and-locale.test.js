import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  projects,
  projectCategories,
  getProjectBySlug,
  getAdjacentProjects,
} from "@/data/projects.js";
import { profile } from "@/data/profile.js";
import { experiences } from "@/data/experience.js";
import { skillCategories } from "@/data/skills.js";
import { i18n } from "@/data/i18n.js";
import { useLocale, resetLocaleForTesting } from "@/composables/useLocale.js";

const PUBLIC_DIR = resolve(process.cwd(), "public");

describe("Portfolio v2 Data Integrity & Privacy", () => {
  const expectedSlugs = [
    "cepatjadiweb",
    "zstow",
    "flowtomasi",
    "borneokita",
    "zstowing",
    "rivies-bakery",
    "koni-ketapang",
    "attendance-app",
    "nusantara-cert",
    "iwash-indonesia",
    "karunia-multifinance",
    "slik-reader",
    "esp32-monitor",
  ];

  it("contains all 13 active projects with unique expected slugs", () => {
    expect(projects).toHaveLength(13);
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(13);
    expect(slugs).toEqual(expectedSlugs);
  });

  it("ensures every project has valid bilingual copy, valid category, <= 10 .webp images, and existing files in public/", () => {
    const validCategories = new Set(projectCategories.map((c) => c.id));
    for (const project of projects) {
      expect(validCategories.has(project.category)).toBe(true);
      expect(project.status.id).toBeTruthy();
      expect(project.status.en).toBeTruthy();
      expect(project.summary.id).toBeTruthy();
      expect(project.summary.en).toBeTruthy();
      expect(project.description.id).toBeTruthy();
      expect(project.description.en).toBeTruthy();
      expect(project.highlights.id.length).toBeGreaterThan(0);
      expect(project.highlights.en.length).toBeGreaterThan(0);
      expect(project.images.length).toBeGreaterThanOrEqual(1);
      expect(project.images.length).toBeLessThanOrEqual(10);

      for (const img of project.images) {
        expect(img.endsWith(".webp")).toBe(true);
        const abs = resolve(PUBLIC_DIR, img.replace(/^\//, ""));
        expect(existsSync(abs), `Missing project image: ${img}`).toBe(true);
      }
    }
  });

  it("ensures every skill item defines an icon path that resolves to an existing file in public/", () => {
    for (const cat of skillCategories) {
      for (const item of cat.items) {
        expect(item.icon, `Missing icon property on skill: ${item.name}`).toBeTruthy();
        const abs = resolve(PUBLIC_DIR, item.icon.replace(/^\//, ""));
        expect(existsSync(abs), `Missing skill icon file: ${item.icon}`).toBe(
          true,
        );
      }
    }
  });

  it("enforces privacy rules: no zerosevenlink strings anywhere and private projects expose zero external links", () => {
    const serialized = JSON.stringify({
      projects,
      profile,
      experiences,
      i18n,
    });
    expect(serialized).not.toMatch(/zerosevenlink/i);

    for (const hiddenSlug of ["zstow", "flowtomasi", "slik-reader"]) {
      const proj = getProjectBySlug(hiddenSlug);
      expect(proj).toBeTruthy();
      expect(Object.keys(proj.links)).toHaveLength(0);
    }
  });

  it("provides getProjectBySlug and wrap-around getAdjacentProjects", () => {
    expect(getProjectBySlug("cepatjadiweb")?.title).toContain("CepatJadiWeb");
    expect(getProjectBySlug("unknown-slug")).toBeUndefined();

    const adjFirst = getAdjacentProjects("cepatjadiweb");
    expect(adjFirst.prev.slug).toBe("esp32-monitor");
    expect(adjFirst.next.slug).toBe("zstow");
  });

  it("includes all 6 LinkedIn/CV work experiences in reverse-chronological order, SyA brand, web category for attendance-app, and Kemenkumham patent", () => {
    expect(profile.brand).toBe("SyA");
    expect(getProjectBySlug("attendance-app")?.category).toBe("web");
    expect(experiences).toHaveLength(6);
    expect(experiences[0].company).toContain("CepatJadiWeb");
    expect(experiences[1].company).toContain("Citilink");
    expect(
      profile.honors.some((h) => h.code === "EC002026004069"),
    ).toBe(true);
    const cvAbs = resolve(PUBLIC_DIR, profile.cvUrl.replace(/^\//, ""));
    expect(existsSync(cvAbs)).toBe(true);
  });
});

describe("useLocale Composable", () => {
  beforeEach(() => {
    localStorage.clear();
    resetLocaleForTesting();
  });

  it("defaults to 'id', switches to 'en', and persists to localStorage", () => {
    const { locale, setLocale, toggleLocale, t, pick } = useLocale();
    expect(locale.value).toBe("id");
    expect(t("nav.projects")).toBeTruthy();

    setLocale("en");
    expect(locale.value).toBe("en");
    expect(localStorage.getItem("lang")).toBe("en");
    expect(pick({ id: "Halo", en: "Hello" })).toBe("Hello");

    toggleLocale();
    expect(locale.value).toBe("id");
    expect(localStorage.getItem("lang")).toBe("id");
  });

  it("falls back to 'id' when localStorage holds an invalid language value", () => {
    localStorage.setItem("lang", "fr");
    resetLocaleForTesting();
    const { locale, setLocale } = useLocale();
    expect(locale.value).toBe("id");

    setLocale("de");
    expect(locale.value).toBe("id");
  });

  it("survives restricted localStorage throwing SecurityError", () => {
    const getSpy = vi
      .spyOn(globalThis.localStorage, "getItem")
      .mockImplementation(() => {
        throw new Error("SecurityError");
      });
    const setSpy = vi
      .spyOn(globalThis.localStorage, "setItem")
      .mockImplementation(() => {
        throw new Error("SecurityError");
      });

    expect(() => resetLocaleForTesting()).not.toThrow();
    const { locale, setLocale } = useLocale();
    expect(locale.value).toBe("id");
    expect(() => setLocale("en")).not.toThrow();
    expect(locale.value).toBe("en");

    getSpy.mockRestore();
    setSpy.mockRestore();
  });
});
