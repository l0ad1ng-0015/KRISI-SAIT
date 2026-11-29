import { supabase } from '$lib/db.server.js';

export async function load() {
	const { data, error } = await supabase
		.from('publications')
		.select('*')
		.eq('is_active', true)
		.order('sort_order', { ascending: true });

	if (error) console.error('Load publications error:', error);

	return { publications: data ?? [] };
}
