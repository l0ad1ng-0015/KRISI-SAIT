import { supabase } from '$lib/db.server.js';
import { fail } from '@sveltejs/kit';
import { randomUUID } from 'node:crypto';

const BUCKET = 'publication-images';
let bucketReady = false;

async function ensureBucket() {
	if (bucketReady) return;
	const { data: buckets } = await supabase.storage.listBuckets();
	if (!buckets?.some((b) => b.name === BUCKET)) {
		await supabase.storage.createBucket(BUCKET, { public: true });
	}
	bucketReady = true;
}

export async function load() {
	const { data: pubs, error } = await supabase
		.from('publications')
		.select('*')
		.order('sort_order', { ascending: true });

	if (error) console.error('Load publications error:', error);
	return { pubs: pubs ?? [] };
}

export const actions = {
	save: async ({ request }) => {
		const data = await request.formData();
		const id = data.get('id') || null;

		let coverImage = data.get('existing_cover_image') || null;
		const file = data.get('cover_image_file');

		if (file instanceof File && file.size > 0) {
			await ensureBucket();
			const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
			const path = `${randomUUID()}.${ext}`;
			const { error: uploadError } = await supabase.storage
				.from(BUCKET)
				.upload(path, file, { contentType: file.type || 'image/jpeg' });

			if (uploadError) return fail(500, { error: 'Грешка при качване на снимка: ' + uploadError.message });

			coverImage = supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
		} else if (data.get('remove_cover_image') === 'on') {
			coverImage = null;
		}

		const payload = {
			title: data.get('title') || '',
			author: data.get('author') || 'Кристина Дойчинова',
			cover_color: data.get('cover_color') || '#c4a8b0',
			cover_image: coverImage,
			href: data.get('href') || '',
			excerpt: data.get('excerpt') || '',
			content_paras: splitParas(data.get('content_paras')),
			is_active: data.get('is_active') === 'on',
			sort_order: Number(data.get('sort_order') || 0)
		};

		let error;
		if (id) {
			({ error } = await supabase.from('publications').update(payload).eq('id', id));
		} else {
			({ error } = await supabase.from('publications').insert(payload));
		}

		if (error) return fail(500, { error: error.message });
	},

	delete: async ({ request }) => {
		const data = await request.formData();
		const id = data.get('id');
		if (!id) return fail(400, { error: 'No id' });

		const { error } = await supabase.from('publications').delete().eq('id', id);
		if (error) return fail(500, { error: error.message });
	}
};

function splitParas(val) {
	if (!val) return [];
	return String(val)
		.split(/\n\s*\n/)
		.map((p) => p.trim())
		.filter(Boolean);
}
