<script>
	import { coverStyle } from '$lib/eventCover.js';

	const FALLBACK_FORM_URL = 'https://forms.gle/WB5RfwZtX1hb3oyXA';

	let { data } = $props();
	const ev = data.event;

	const todayStr = new Date().toISOString().slice(0, 10);
	const isPast = $derived(!!ev.event_date && ev.event_date < todayStr);

	const hasTopic = ev.topic || ev.topic_paras?.length;
	const hasDescription = ev.description_paras?.length || ev.paras?.length;
	const registerUrl = ev.form_url || FALLBACK_FORM_URL;

	const sections = [
		hasTopic && { id: 'tema', label: 'Тема' },
		hasDescription && { id: 'opisanie', label: 'Описание' },
		{ id: 'registratsiya', label: 'Регистрация' }
	].filter(Boolean);
</script>

<svelte:head>
	<title>{ev.title} — Кристина Дойчинова | Ментор</title>
	<meta name="description" content={(ev.topic || ev.paras?.[0] || '').slice(0, 160)} />
	<meta property="og:title" content="{ev.title} — Кристина Дойчинова" />
	<meta property="og:description" content={(ev.topic || ev.paras?.[0] || '').slice(0, 160)} />
	<meta property="og:url" content="https://kristinadoychinova.com/sabitiya/{ev.id}" />
	{#if ev.cover_image}
		<meta property="og:image" content={ev.cover_image} />
	{/if}
</svelte:head>

<!-- BANNER -->
<section class="banner" class:banner--photo={!!ev.cover_image} style={coverStyle(ev)}></section>

<!-- HEAD -->
<section class="detail-head">
	<div class="detail-head__inner container">
		<a href="/sabitiya" class="back-link">← Всички събития</a>

		<div class="detail-head__row">
			<div class="detail-head__text">
				<div class="detail-head__meta-row">
					{#if ev.num}<span class="detail-head__num">{ev.num}</span>{/if}
					{#if ev.type}<span class="detail-head__type">{ev.type}</span>{/if}
					{#if isPast}<span class="detail-head__type detail-head__type--past">Проведено</span>{/if}
				</div>
				<h1>{ev.title}</h1>
				<div class="detail-head__facts">
					{#if ev.date}<span>{ev.date}</span>{/if}
					{#each ev.details ?? [] as d}
						<span class="dot" aria-hidden="true"></span>
						<span>{d}</span>
					{/each}
				</div>
			</div>

			{#if !isPast}
				<a href={registerUrl} target="_blank" rel="noopener noreferrer" class="btn btn-primary detail-head__cta">
					Регистрирай се
				</a>
			{/if}
		</div>

		{#if sections.length > 1}
			<nav class="section-tabs">
				{#each sections as s}
					<a href="#{s.id}">{s.label}</a>
				{/each}
			</nav>
		{/if}
	</div>
</section>

<!-- BODY -->
<section class="detail-body">
	<div class="detail-body__inner container">
		{#if hasTopic}
			<div id="tema" class="section">
				<p class="section-tag">Тема</p>
				{#if ev.topic}
					<blockquote class="topic-quote">{ev.topic}</blockquote>
				{/if}
				{#each ev.topic_paras ?? [] as p}
					<p class="section-p">{p}</p>
				{/each}
			</div>
		{/if}

		{#if hasDescription}
			<div id="opisanie" class="section">
				<p class="section-tag">Описание</p>
				{#each (ev.description_paras?.length ? ev.description_paras : ev.paras) ?? [] as p}
					<p class="section-p">{p}</p>
				{/each}
			</div>
		{/if}

		<div id="registratsiya" class="section">
			<p class="section-tag">Регистрация</p>
			{#if ev.registration_note}
				<p class="section-p">{ev.registration_note}</p>
			{/if}
			{#if isPast}
				<p class="past-note">Това събитие вече се проведе. Следи страницата за предстоящи дати.</p>
			{:else}
				<a href={registerUrl} target="_blank" rel="noopener noreferrer" class="btn btn-primary">
					Регистрирай се
				</a>
			{/if}
		</div>

		{#if ev.webinars?.length}
			<div class="section webinars">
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
	/* BANNER */
	.banner {
		margin-top: var(--nav-h);
		height: 320px;
		background-size: cover;
		background-position: center;
	}

	.banner:not(.banner--photo) {
		height: 180px;
	}

	/* HEAD */
	.detail-head {
		border-bottom: 1px solid var(--border);
		padding: 32px 0 0;
	}

	.detail-head__inner {
		max-width: 900px;
	}

	.back-link {
		display: inline-block;
		font-size: 0.78rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--secondary);
		margin-bottom: 20px;
		transition: opacity 0.2s;
	}

	.back-link:hover {
		opacity: 0.7;
	}

	.detail-head__row {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 24px;
		margin-bottom: 24px;
	}

	.detail-head__meta-row {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-bottom: 14px;
	}

	.detail-head__num {
		font-family: var(--heading-font);
		font-size: 1.1rem;
		font-style: italic;
		color: var(--secondary);
		opacity: 0.8;
	}

	.detail-head__type {
		font-size: 0.66rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		padding: 4px 13px;
		border: 1px solid var(--border);
		border-radius: 100px;
		color: var(--secondary);
	}

	.detail-head__type--past {
		opacity: 0.6;
	}

	.detail-head h1 {
		font-family: var(--heading-font);
		font-size: clamp(2.1rem, 4.2vw, 3.1rem);
		font-weight: 400;
		line-height: 1.12;
		color: var(--text);
		margin-bottom: 14px;
	}

	.detail-head__facts {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px;
		font-size: 0.9rem;
		color: var(--text-muted);
	}

	.dot {
		width: 3px;
		height: 3px;
		border-radius: 50%;
		background: var(--text-muted);
		opacity: 0.6;
	}

	.detail-head__cta {
		flex-shrink: 0;
		white-space: nowrap;
	}

	.section-tabs {
		display: flex;
		gap: 32px;
		border-top: 1px solid var(--border);
		margin-top: 28px;
	}

	.section-tabs a {
		padding: 16px 0;
		font-size: 0.78rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-muted);
		border-top: 2px solid transparent;
		margin-top: -1px;
		transition: color 0.2s;
	}

	.section-tabs a:hover {
		color: var(--secondary);
		border-top-color: var(--secondary);
	}

	/* BODY */
	.detail-body {
		padding: 56px 0 100px;
	}

	.detail-body__inner {
		max-width: 760px;
	}

	.section {
		padding-bottom: 48px;
		margin-bottom: 48px;
		border-bottom: 1px solid var(--border);
		scroll-margin-top: calc(var(--nav-h) + 16px);
	}

	.section:last-child {
		border-bottom: none;
		margin-bottom: 0;
		padding-bottom: 0;
	}

	.topic-quote {
		font-family: var(--heading-font);
		font-size: clamp(1.3rem, 2.4vw, 1.7rem);
		font-style: italic;
		color: var(--secondary);
		line-height: 1.5;
		border-left: 2px solid var(--secondary);
		padding-left: 24px;
		margin: 0 0 24px;
	}

	.section-p {
		font-size: 1rem;
		color: var(--text-muted);
		line-height: 1.9;
		margin-bottom: 18px;
	}

	.section-p:last-child {
		margin-bottom: 0;
	}

	.past-note {
		font-family: var(--heading-font);
		font-style: italic;
		color: var(--text-muted);
		border-left: 2px solid var(--secondary);
		padding-left: 20px;
	}

	/* WEBINARS (legacy nested list) */
	.webinar {
		background: var(--card-bg);
		border-radius: var(--radius);
		padding: 32px 36px;
		margin-top: 22px;
	}

	.webinar:first-child {
		margin-top: 0;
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

	@media (max-width: 700px) {
		.banner {
			height: 220px;
		}

		.banner:not(.banner--photo) {
			height: 140px;
		}

		.detail-head__row {
			flex-direction: column;
			align-items: flex-start;
			gap: 16px;
		}

		.section-tabs {
			gap: 20px;
			overflow-x: auto;
		}

		.webinar {
			padding: 24px 24px;
		}

		.webinar__header {
			flex-direction: column;
			gap: 6px;
		}
	}
</style>
