export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ 'src/images': 'images', 'src/blog.css': 'blog.css' });
  return { dir: { input: 'src' }, markdownTemplateEngine: false };
}
