import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import AboutView from "@/views/AboutView.vue";
import ProjectsView from "@/views/ProjectsView.vue";
import ProjectDetailView from "@/views/ProjectDetailView.vue";
import ContactView from "@/views/ContactView.vue";
import NotFoundView from "@/views/NotFoundView.vue";
import { getProjectBySlug } from "@/data/projects.js";
import { useLocale } from "@/composables/useLocale.js";

export const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
    meta: { titleKey: "titles.home" },
  },
  {
    path: "/about",
    name: "about",
    component: AboutView,
    meta: { titleKey: "titles.about" },
  },
  {
    path: "/projects",
    name: "projects",
    component: ProjectsView,
    meta: { titleKey: "titles.projects" },
  },
  {
    path: "/projects/:slug",
    name: "project-detail",
    component: ProjectDetailView,
    meta: { titleKey: "titles.projects" },
  },
  {
    path: "/contact",
    name: "contact",
    component: ContactView,
    meta: { titleKey: "titles.contact" },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: NotFoundView,
    meta: { titleKey: "titles.notFound" },
  },
];

export function applyDocumentTitle(to) {
  if (typeof document === "undefined") return;
  const { t } = useLocale();
  if (to?.name === "project-detail") {
    const project = getProjectBySlug(to.params?.slug);
    document.title = project
      ? `${project.title} | SweetSya`
      : t("titles.notFound");
    return;
  }
  const key = to?.meta?.titleKey || "titles.home";
  document.title = t(key);
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) {
      return { el: to.hash, behavior: "smooth" };
    }
    return { top: 0, left: 0, behavior: "instant" };
  },
});

router.afterEach((to) => {
  applyDocumentTitle(to);
});

export default router;
