import { createRouter, createWebHistory } from 'vue-router'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [

  ],
})


const viewComponents = import.meta.glob('@/views/**/*.vue')

export function registerDynamicRoutes(allLinks) {
  if (!allLinks || !Array.isArray(allLinks)) return;

  allLinks.forEach((link) => {
    const cleanPath = link.route.startsWith('/') ? link.route.substring(1) : link.route;
    const filePath = `/src/views/${cleanPath}.vue`;

    // console.log("Checking for file:", filePath);
    // console.log("Does it exist in glob?", !!viewComponents[filePath]);

    if (viewComponents[filePath]) {
      router.addRoute({
        path: `/${cleanPath}`,
        name: link.route,
        component: viewComponents[filePath]
      });
    }
  });
}

export default router