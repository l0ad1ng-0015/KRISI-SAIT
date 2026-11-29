import { supabase } from '$lib/db.server.js';
import { error } from '@sveltejs/kit';

export async function load({ params }) {
	const { data, error: err } = await supabase
		.from('events')
		.select('*, webinars(*)')
		.eq('id', params.id)
		.eq('is_active', true)
		.single();

	if (err || !data) error(404, 'Събитието не е намерено');

	return { event: data };
}
