import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
import { BOOKSHELF } from '../data/bookshelf';

export async function GET(context: APIContext) {
  const origin = (context.site?.toString() ?? `https://${SITE.domain}`).replace(/\/$/, '');
  const projects = (await getCollection('projects', ({ data }) => data.locale === 'en')).sort(
    (a, b) => a.data.order - b.data.order
  );
  const articles = (await getCollection('writing', ({ data }) => data.locale === 'en')).sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf()
  );

  const lines = [
    `# ${SITE.name.en} (${SITE.name.zh})`,
    '',
    `> ${SITE.headline.en} ${SITE.headlineMuted.en} ${SITE.ethos.en}`,
    '',
    '## Key Pages',
    `- Home (EN): ${origin}/`,
    `- Home (ZH): ${origin}/zh`,
    `- About: ${origin}/about`,
    `- Projects: ${origin}/projects`,
    `- Writing & Notes: ${origin}/writing`,
    `- Uses: ${origin}/uses`,
    `- Archive (Timeline, Awards & Map): ${origin}/archive`,
    `- Bookshelf (${BOOKSHELF.length} books): ${origin}/bookshelf`,
    `- RSS (EN): ${origin}/rss.xml`,
    `- RSS (ZH): ${origin}/zh/rss.xml`,
    '',
    '## Projects',
    ...projects.map((p) => `- ${p.data.title} (${origin}/projects/${p.data.slugKey}): ${p.data.tagline}`),
    '',
    '## Writing',
    ...articles.map(
      (a) =>
        `- ${a.data.title} (${origin}/writing/${a.data.slugKey}, ${a.data.publishedAt.toISOString().slice(0, 10)}): ${a.data.summary}`
    ),
    '',
    '## Contact',
    `- Email: ${SITE.email}`,
    ...SITE.socials.map((s) => `- ${s.label}: ${s.href} (${s.handle})`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
