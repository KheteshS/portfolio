import Handlebars from "handlebars";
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

// One page per story, so each has its own address.
export default defineConfig({
  appType: "mpa",
  plugins: [injectContent()],
  build: {
    rollupOptions: {
      input: { change: "index.html", zoom: "zoom/index.html", night: "night/index.html" },
    },
  },
});
