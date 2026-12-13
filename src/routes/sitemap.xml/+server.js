import { supabase } from '$lib/db.server.js';

const SITE = 'https://kristinadoychinova.com';

const staticPages = [
	{ path: '/', changefreq: 'weekly', priority: '1.0' },
	{ path: '/lichni-sreshti', changefreq: 'monthly', priority: '0.9' },
	{ path: '/sabitiya', changefreq: 'weekly', priority: '0.8' },
	{ path: '/za-kristina', changefreq: 'monthly', priority: '0.7' },
	{ path: '/spodeliane', changefreq: 'weekly', priority: '0.7' },
	{ path: '/kontakti', changefreq: 'monthly', priority: '0.7' },
	{ path: '/privacy', changefreq: 'yearly', priority: '0.3' },
	{ path: '/terms', changefreq: 'yearly', priority: '0.3' }
];

function urlEntry(loc, lastmod, changefreq, priority) {
	return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

export async function GET() {
	const today = new Date().toISOString().slice(0, 10);

	const staticEntries = staticPages.map((p) => urlEntry(`${SITE}${p.path}`, today, p.changefreq, p.priority));

	const { data: events } = await supabase
		.from('events')
		.select('id, created_at')
		.eq('is_active', true);

	const eventEntries = (events ?? []).map((e) =>
		urlEntry(`${SITE}/sabitiya/${e.id}`, (e.created_at ?? today).slice(0, 10), 'monthly', '0.6')
	);

	const { data: pubs } = await supabase
		.from('publications')
		.select('id, created_at')
		.eq('is_active', true);

	const pubEntries = (pubs ?? []).map((p) =>
		urlEntry(`${SITE}/spodeliane/${p.id}`, (p.created_at ?? today).slice(0, 10), 'monthly', '0.6')
	);

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticEntries, ...eventEntries, ...pubEntries].join('\n')}
</urlset>
`;

	return new Response(body, {
		headers: { 'Content-Type': 'application/xml' }
	});
}
