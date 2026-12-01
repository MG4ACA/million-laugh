// Post-generation sitemap enhancement script
// This runs after `nuxt generate` to ensure sitemap.xml is properly generated
// The @nuxtjs/sitemap module handles most of this automatically during build

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

const publicDir = join(process.cwd(), '.output', 'public');
const sitemapPath = join(publicDir, 'sitemap.xml');

console.log('🔍 Checking sitemap generation...');

if (existsSync(sitemapPath)) {
  const sitemap = readFileSync(sitemapPath, 'utf-8');
  console.log('✅ sitemap.xml found at:', sitemapPath);
  console.log('📄 Size:', sitemap.length, 'bytes');
  
  // Verify it has the expected URLs
  const urls = sitemap.match(/<loc>(.*?)<\/loc>/g);
  if (urls) {
    console.log('📋 URLs in sitemap:');
    urls.forEach(url => console.log('  -', url.replace(/<\/?loc>/g, '')));
  }
} else {
  console.warn('⚠️  sitemap.xml not found at:', sitemapPath);
  console.log('💡 Make sure @nuxtjs/sitemap is configured in nuxt.config.ts');
  console.log('💡 Run `npm run generate` to build the static site with sitemap');
}

console.log('✅ Post-generation check complete');