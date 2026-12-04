// Explicit route definitions for sitemap generation
// This ensures ALL pages are included in sitemap.xml even if not linked

export const staticRoutes = [
  '/',
  '/about',
  '/services',
  '/events',
  '/venues',
  '/gallery',
  '/contact',
  '/csr',
  '/work',
];

// Dynamic routes (if you add blog/posts later)
// export const dynamicRoutes = async () => {
//   const posts = await fetchPosts();
//   return posts.map(post => `/blog/${post.slug}`);
// };