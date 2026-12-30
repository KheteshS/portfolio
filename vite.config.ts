import Handlebars from "handlebars";
import vue from "@vitejs/plugin-vue";
import glsl from "vite-plugin-glsl";
import { defineConfig, type Plugin } from "vite";
import { content } from "./src/content/portfolio";

/**
 * Fills the {{placeholders}} in each page with facts from src/content, in dev and in builds.
 * A misspelt name is an error, never a silent blank.
 */
const injectContent = (): Plugin => {
  const handlebars = Handlebars.create();
  // Strict mode does not cover `{{#each}}`, which would render nothing for an unknown list.
  const each = handlebars.helpers.each;
  handlebars.registerHelper("each", function (this: unknown, list: unknown, options: Handlebars.HelperOptions) {
    if (typeof list !== "object" || list === null) {
      throw new Error("{{#each}} was given something that does not exist. Check its spelling.");
    }
    return each.call(this, list, options);
  });

  return {
    name: "inject-content",
    transformIndexHtml: {
      order: "pre",
      handler: (html) => handlebars.compile(html, { strict: true })(content),
    },
  };
};

/**
 * The studio is a single-page app under /studio/ whose project pages live at /studio/project/<name>.
 * Those addresses have no file of their own, so serve the studio page for them (dev and preview).
 * A production host needs the same rewrite.
 */
const studioRoutes = (): Plugin => {
  const rewrite = (server: { middlewares: { use: (fn: (req: { url?: string }, res: unknown, next: () => void) => void) => void } }) => {
    server.middlewares.use((req, _res, next) => {
      if (req.url?.startsWith("/studio/project/")) req.url = "/studio/";
      next();
    });
  };
  return { name: "studio-routes", configureServer: rewrite, configurePreviewServer: rewrite };
};

// One page per story, so each has its own address.
export default defineConfig({
  appType: "mpa",
  plugins: [
    injectContent(),
    studioRoutes(),
    vue(),
    glsl({ include: ["**/*.glsl", "**/*.vert", "**/*.frag"], defaultExtension: "glsl", warnDuplicatedImports: false }),
  ],
  resolve: { extensions: [".js", ".jsx", ".ts", ".tsx", ".json", ".glsl"] },
  assetsInclude: ["**/*.glb", "**/*.gltf"],
  css: {
    preprocessorOptions: {
      // Shared SCSS mixins for the studio page (the only SCSS in the project).
      scss: { additionalData: `@use "/src/stories/studio/assets/styles/mixins.scss";` },
    },
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      input: { home: "index.html", change: "change/index.html", zoom: "zoom/index.html", night: "night/index.html", studio: "studio/index.html" },
    },
  },
});
