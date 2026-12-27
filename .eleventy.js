const CleanCSS = require("clean-css");
const { eleventyImageTransformPlugin } = require("@11ty/eleventy-img");
const htmlmin = require("html-minifier");
const markdownIt = require("markdown-it");
const markdownItAnchor = require("markdown-it-anchor");

module.exports = function(eleventyConfig) {
  eleventyConfig.addCollection("projects", collection =>
    collection.getFilteredByGlob("projects/*.md").sort((a, b) => a.data.order - b.data.order)
  );

  eleventyConfig.addGlobalData("year", new Date().getFullYear());

  eleventyConfig.addFilter("cssmin", code => new CleanCSS({}).minify(code).styles);

  eleventyConfig.addTransform("htmlmin", (content, outputPath) =>
    outputPath && outputPath.endsWith(".html")
      ? htmlmin.minify(content, { useShortDoctype: true, removeComments: true, collapseWhitespace: true })
      : content
  );

  eleventyConfig.addFilter("faqSchema", faq => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a.replaceAll("`", "") }
    }))
  }));

  // Adds width and height to every image and serves AVIF with a WebP fallback.
  // Lazy by default: images at the top of a page set loading="eager" themselves.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["avif", "webp"],
    htmlOptions: { imgAttributes: { loading: "lazy", decoding: "async" } }
  });

  // Button link for Markdown pages: {% button "Download" "https://…" %}
  eleventyConfig.addShortcode("button", (text, url) => `<a class="button" href="${url}">${text}</a>`);

  // Files served as they are: images and icons.
  for (const path of ["grafium", "sentrito", "argopus", "favicon.svg", "og.png", "robots.txt", "sitemap.xml", "CNAME"]) {
    eleventyConfig.addPassthroughCopy(path);
  }

  eleventyConfig.setLibrary("md", markdownIt({
    html: true, // project pages use raw HTML such as <small> for trademark notices
    breaks: true,
    linkify: true
  }).use(markdownItAnchor));

  return {
    templateFormats: ["md", "njk"],
    markdownTemplateEngine: "liquid",
    dir: { input: ".", includes: "_includes", data: "_data", output: "_site" }
  };
};
