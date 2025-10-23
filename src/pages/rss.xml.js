import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const articles = await getCollection('articles');
  return rss({
    title: 'Your Name - Blog',
    description: 'Technical articles and tutorials',
    site: context.site,
    items: articles.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/articles/${post.slug}/`,
    })),
  });
}