export const dynamic = "force-static";
export default function sitemap() {
  return [{
    url: 'https://sancha-nine.vercel.app/',
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 1
  }];
}
