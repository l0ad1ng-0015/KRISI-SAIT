import { supabase } from '$lib/db.server.js';

export async function load() {
	const { data, error } = await supabase
		.from('events')
		.select('*, webinars(*)')
		.eq('is_active', true)
		.order('sort_order', { ascending: true });

	if (error) console.error('Load events error:', error);

	const events = data ?? [];
	const todayStr = new Date().toISOString().slice(0, 10);

	const upcoming = events
		.filter((e) => !e.event_date || e.event_date >= todayStr)
		.sort((a, b) => {
			if (!a.event_date) return 1;
			if (!b.event_date) return -1;
			return a.event_date.localeCompare(b.event_date);
		});

	const past = events
		.filter((e) => e.event_date && e.event_date < todayStr)
		.sort((a, b) => b.event_date.localeCompare(a.event_date));

	return { upcoming, past };
}
