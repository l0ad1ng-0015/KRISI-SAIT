import { supabase } from '$lib/db.server.js';
import { fail } from '@sveltejs/kit';
import { randomUUID } from 'node:crypto';

const BUCKET = 'event-images';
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
	const { data: events, error } = await supabase
		.from('events')
		.select('*, webinars(*)')
		.order('sort_order', { ascending: true });

	if (error) console.error('Load events error:', error);
	return { events: events ?? [] };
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
			num: data.get('num') || '',
			type: data.get('type') || '',
			title: data.get('title') || '',
			date: data.get('date') || '',
			event_date: data.get('event_date') || null,
			form_url: data.get('form_url') || '',
			cover_image: coverImage,
			gradient: data.get('gradient') || 'linear-gradient(150deg,#d4bfc3,#9e7a84)',
			paras: splitLines(data.get('paras')),
			details: splitLines(data.get('details')),
			topic: data.get('topic') || '',
			topic_paras: splitLines(data.get('topic_paras')),
			description_paras: splitLines(data.get('description_paras')),
			registration_note: data.get('registration_note') || '',
			is_active: data.get('is_active') === 'on',
			sort_order: Number(data.get('sort_order') || 0)
		};

		let error;
		if (id) {
			({ error } = await supabase.from('events').update(payload).eq('id', id));
		} else {
			({ error } = await supabase.from('events').insert(payload));
		}

		if (error) return fail(500, { error: error.message });
	},

	delete: async ({ request }) => {
		const data = await request.formData();
		const id = data.get('id');
		if (!id) return fail(400, { error: 'No id' });

		const { error } = await supabase.from('events').delete().eq('id', id);
		if (error) return fail(500, { error: error.message });
	},

	toggle: async ({ request }) => {
		const data = await request.formData();
		const id = data.get('id');
		const is_active = data.get('is_active') === 'true';

		const { error } = await supabase.from('events').update({ is_active }).eq('id', id);
		if (error) return fail(500, { error: error.message });
	}
};

function splitLines(val) {
	if (!val) return [];
	return String(val)
		.split('\n')
		.map((l) => l.trim())
		.filter(Boolean);
}
