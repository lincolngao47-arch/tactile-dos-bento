import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../../data/site';

export async function GET(context: APIContext) {
  const articles = (await getCollection('writing', ({ data }) => data.locale === 'zh')).sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf()
  );

  return rss({
    title: `${SITE.name.zh} · 文章`,
    description: SITE.ethos.zh,
    site: context.site ?? `https://${SITE.domain}`,
    items: articles.map((post) => ({
      title: post.data.title,
      pubDate: post.data.publishedAt,
      description: post.data.summary,
      link: `/zh/writing/${post.data.slugKey}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}
