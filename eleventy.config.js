import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });

  // 28.11.2026
  eleventyConfig.addFilter("ru", (d) => {
    const x = new Date(d);
    return [x.getDate(), x.getMonth() + 1].map((n) => String(n).padStart(2, "0")).join(".") + "." + x.getFullYear();
  });
  // «+7 (900) 000-00-00» → «+79000000000» для ссылки tel:
  eleventyConfig.addFilter("tel", (p) => String(p || "").replace(/[^\d+]/g, ""));
  eleventyConfig.addGlobalData("build", String(Date.now()));
  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: false,
  };
}
