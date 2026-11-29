<script>
	import { coverStyle } from '$lib/eventCover.js';

	const FALLBACK_FORM_URL = 'https://forms.gle/WB5RfwZtX1hb3oyXA';

	let { data } = $props();
	const ev = data.event;

	const todayStr = new Date().toISOString().slice(0, 10);
	const isPast = $derived(!!ev.event_date && ev.event_date < todayStr);
</script>

<svelte:head>
	<title>{ev.title} — Кристина Дойчинова | Ментор</title>
	<meta name="description" content={(ev.paras?.[0] ?? '').slice(0, 160)} />
	<meta property="og:title" content="{ev.title} — Кристина Дойчинова" />
	<meta property="og:description" content={(ev.paras?.[0] ?? '').slice(0, 160)} />
	<meta property="og:url" content="https://kristinadoychinova.com/sabitiya/{ev.id}" />
</svelte:head>

<!-- DETAIL HERO -->
<section class="detail-hero" class:detail-hero--photo={!!ev.cover_image} style={coverStyle(ev)}>
	<div class="detail-hero__inner container">
		<a href="/sabitiya" class="back-link">← Всички събития</a>
		<div class="detail-hero__meta-row">
			{#if ev.num}<span class="detail-hero__num">{ev.num}</span>{/if}
			{#if ev.type}<span class="detail-hero__type">{ev.type}</span>{/if}
			{#if isPast}<span class="detail-hero__type detail-hero__type--past">Проведено</span>{/if}
		</div>
		<h1>{ev.title}</h1>
		{#if ev.date}<p class="detail-hero__date">{ev.date}</p>{/if}
	</div>
</section>

<!-- BODY -->
<section class="detail-body">
	<div class="detail-body__inner container">
		<div class="detail-body__content">
			{#each ev.paras ?? [] as p}
				<p class="detail-body__p">{p}</p>
			{/each}

			{#if ev.details?.length}
				<div class="chips">
					{#each ev.details as d}
						<span class="chip">{d}</span>
					{/each}
				</div>
			{/if}

			{#if isPast}
				<p class="past-note">Това събитие вече се проведе. Следи страницата за предстоящи дати.</p>
			{:else}
				<a
					href={ev.form_url || FALLBACK_FORM_URL}
					target="_blank"
					rel="noopener noreferrer"
					class="btn btn-primary"
				>
					Регистрирай се
				</a>
			{/if}
		</div>

		{#if ev.webinars?.length}
			<div class="webinars">
				<p class="section-tag">Теми</p>
				{#each ev.webinars as w}
					<div class="webinar">
						<div class="webinar__header">
							<h2 class="webinar__title">{w.title}</h2>
							{#if w.date}<span class="webinar__date">{w.date}</span>{/if}
						</div>
						{#each w.paras ?? [] as p}
							<p class="webinar__p">{p}</p>
						{/each}
						{#if !isPast}
							<a
								href={w.form_url || FALLBACK_FORM_URL}
								target="_blank"
								rel="noopener noreferrer"
								class="btn btn-outline webinar__btn"
							>
								За записване, попълнете формата
							</a>
						{/if}
					</div>
				{/each}
			</div>
		{/if}
	</div>
</section>

<style>
	/* DETAIL HERO */
	.detail-hero {
		position: relative;
		padding: calc(var(--nav-h) + 48px) 0 56px;
		color: #fff;
	}

	.detail-hero--photo::before {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(180deg, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0.55) 100%);
	}

	.detail-hero__inner {
		position: relative;
		z-index: 1;
		max-width: 760px;
	}

	.back-link {
		display: inline-block;
		font-size: 0.78rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: rgba(255, 255, 255, 0.85);
		margin-bottom: 28px;
		transition: opacity 0.2s;
	}

	.back-link:hover {
		opacity: 0.7;
	}

	.detail-hero__meta-row {
		display: flex;
		align-items: center;
		gap: 14px;
		margin-bottom: 16px;
	}

	.detail-hero__num {
		font-family: var(--heading-font);
		font-size: 1.1rem;
		font-style: italic;
		opacity: 0.8;
	}

	.detail-hero__type {
		font-size: 0.68rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		padding: 5px 14px;
		border: 1px solid rgba(255, 255, 255, 0.5);
		border-radius: 100px;
	}

	.detail-hero__type--past {
		border-color: rgba(255, 255, 255, 0.3);
		opacity: 0.75;
	}

	.detail-hero h1 {
		font-family: var(--heading-font);
		font-size: clamp(2.4rem, 5vw, 3.6rem);
		font-weight: 400;
		line-height: 1.1;
		margin-bottom: 12px;
	}

	.detail-hero__date {
		font-family: var(--heading-font);
		font-style: italic;
		font-size: 1.05rem;
		opacity: 0.9;
	}

	/* BODY */
	.detail-body {
		padding: 64px 0 100px;
	}

	.detail-body__inner {
		max-width: 760px;
	}

	.detail-body__content {
		margin-bottom: 40px;
	}

	.detail-body__p {
		font-size: 1rem;
		color: var(--text-muted);
		line-height: 1.9;
		margin-bottom: 18px;
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin: 22px 0 30px;
	}

	.chip {
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-muted);
		padding: 6px 16px;
		border: 1px solid var(--border);
		border-radius: 100px;
	}

	.past-note {
		font-family: var(--heading-font);
		font-style: italic;
		color: var(--text-muted);
		border-left: 2px solid var(--secondary);
		padding-left: 20px;
	}

	/* WEBINARS */
	.webinars {
		border-top: 1px solid var(--border);
		padding-top: 40px;
	}

	.webinar {
		background: var(--card-bg);
		border-radius: var(--radius);
		padding: 32px 36px;
		margin-top: 22px;
	}

	.webinar__header {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 24px;
		margin-bottom: 14px;
	}

	.webinar__title {
		font-family: var(--heading-font);
		font-size: 1.5rem;
		font-weight: 400;
		color: var(--text);
		line-height: 1.2;
	}

	.webinar__date {
		font-family: var(--heading-font);
		font-style: italic;
		font-size: 0.9rem;
		color: var(--text-muted);
		white-space: nowrap;
	}

	.webinar__p {
		font-size: 0.92rem;
		color: var(--text-muted);
		line-height: 1.85;
		margin-bottom: 10px;
	}

	.webinar__btn {
		margin-top: 16px;
	}

	@media (max-width: 600px) {
		.webinar {
			padding: 24px 24px;
		}

		.webinar__header {
			flex-direction: column;
			gap: 6px;
		}
	}
</style>
