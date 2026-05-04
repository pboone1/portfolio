import { createBrowserRouter } from "react-router";
import DesignCanvasLayout from "./DesignCanvasLayout";
import HomePage from "./pages/HomePage";
import WorkDetailPage from "./pages/WorkDetailPage";
import WorkGalleryPage from "./pages/WorkGalleryPage";
import WorkProjectCaseStudyPage from "./pages/WorkProjectCaseStudyPage";
import WorkAthleticRedirectPage from "./pages/WorkAthleticRedirectPage";
import IntroPage from "./pages/IntroPage";
import AboutPage from "./pages/AboutPage";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: DesignCanvasLayout,
      children: [
        { index: true, Component: HomePage },
        { path: "work-detail", Component: WorkDetailPage },
        { path: "work/athletic", Component: WorkAthleticRedirectPage },
        { path: "work/project/:slug", Component: WorkProjectCaseStudyPage },
        { path: "work", Component: WorkGalleryPage },
        { path: "intro", Component: IntroPage },
        { path: "about", Component: AboutPage },
      ],
    },
  ],
  getRouterOpts(),
);

function getRouterOpts(): { basename: string } | undefined {
  const raw = import.meta.env.BASE_URL ?? "/";
  if (raw === "/" || raw === "./" || raw === "") return undefined;
  const basename = raw.endsWith("/") ? raw.slice(0, -1) : raw;
  return { basename };
}
