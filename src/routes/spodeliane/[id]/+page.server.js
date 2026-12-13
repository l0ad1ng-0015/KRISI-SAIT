import { supabase } from '$lib/db.server.js';
import { error } from '@sveltejs/kit';

export async function load({ params }) {
	const { data, error: err } = await supabase
		.from('publications')
		.select('*')
		.eq('id', params.id)
		.eq('is_active', true)
		.single();

	if (err || !data) error(404, 'Публикацията не е намерена');

	return { pub: data };
}
