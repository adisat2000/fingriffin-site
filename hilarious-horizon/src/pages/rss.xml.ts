import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const escapeXml = (str: string) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() ?? 'https://www.fingriffin.com').replace(/\/$/, '');
  const articles = (await getCollection('articles', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );

  const items = articles
    .map(
      (article) => `    <item>
      <title>${escapeXml(article.data.title)}</title>
      <link>${baseUrl}/articles/${article.id}/</link>
      <guid>${baseUrl}/articles/${article.id}/</guid>
      <pubDate>${article.data.date.toUTCString()}</pubDate>
      <category>${escapeXml(article.data.category)}</category>
      <description>${escapeXml(article.data.description)}</description>
    </item>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Fingriffin</title>
    <description>Practical lessons on investing, entrepreneurship, and financial decision-making.</description>
    <link>${baseUrl}</link>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    <language>en-in</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
