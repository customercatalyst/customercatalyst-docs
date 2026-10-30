import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

/** Serves each guide's Markdown source at /<slug>.md for the "Copy page" / "View as Markdown" actions.
 *  Same rule as src/components/PageTitle.astro: every published page except the home and 404 pages. */
export const getStaticPaths = (async () => {
	const docs = await getCollection('docs', (d) => !d.data.draft && d.id !== 'index' && d.id !== '404' && d.data.template !== 'splash');
	return docs.map((doc) => ({ params: { slug: doc.id }, props: { doc } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ doc: CollectionEntry<'docs'> }> = ({ props: { doc } }) => {
	const { title, description } = doc.data;
	const head = `# ${title}\n\n${description ? `> ${description}\n\n` : ''}`;
	return new Response(head + (doc.body ?? '').trim() + '\n', {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
	});
};
