<script>
	import { coverStyle } from '$lib/eventCover.js';

	let { data } = $props();

	let tab = $state('upcoming');
	const list = $derived(tab === 'upcoming' ? data.upcoming : data.past);
</script>

<svelte:head>
	<title>Предстоящи Събития — Кристина Дойчинова | Ментор</title>
	<meta name="description" content="Вътрешен мир и автентичност, онлайн медитации и уебинари с Кристина Дойчинова. Регистрирайте се за следващото събитие." />
	<meta property="og:title" content="Предстоящи Събития — Кристина Дойчинова" />
	<meta property="og:description" content="Вътрешен мир и автентичност, онлайн медитации и уебинари с Кристина Дойчинова. Регистрирайте се за следващото събитие." />
	<meta property="og:url" content="https://kristinadoychinova.com/sabitiya" />
	<meta property="og:image" content="https://kristinadoychinova.com/photos/sabitiya.webp" />
	<meta property="og:image:alt" content="Предстоящи събития с Кристина Дойчинова" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Предстоящи Събития — Кристина Дойчинова | Ментор" />
	<meta
		name="twitter:description"
		content="Вътрешен мир и автентичност, онлайн медитации и уебинари с Кристина Дойчинова. Регистрирайте се за следващото събитие."
	/>
	<meta name="twitter:image" content="https://kristinadoychinova.com/photos/sabitiya.webp" />
</svelte:head>

<!-- PAGE HERO -->
<section class="page-hero">
	<div class="page-hero__inner container">
		<h1>Предстоящи<br /><em>събития</em></h1>
		<div class="page-hero__divider" aria-hidden="true"></div>
		<p class="page-hero__quote">„Несъзнаваното има и иска да сподели толкова много. Жадува да бъде чуто и отразено."</p>
		<img src="/logos/logo-black-name.png" alt="Кристина Дойчинова" class="page-hero__signature" />
		<div class="page-hero__meta">
			<span>Преживяване</span>
			<span class="page-hero__dot"></span>
			<span>Свързване</span>
			<span class="page-hero__dot"></span>
			<span>Вдъхновение</span>
		</div>
	</div>
</section>

<!-- GRID -->
<section class="grid-section">
	<div class="grid-section__inner container">
		<div class="tabs">
			<button class="tab" class:tab--active={tab === 'upcoming'} onclick={() => (tab = 'upcoming')}>
				Предстоящи
			</button>
			<button class="tab" class:tab--active={tab === 'past'} onclick={() => (tab = 'past')}>
				Минали
			</button>
		</div>

		{#if list.length === 0}
			<div class="empty">
				<p class="empty__label">{tab === 'upcoming' ? 'Скоро' : 'Все още няма'}</p>
				<p class="empty__text">
					{tab === 'upcoming'
						? 'Нови събития предстоят. Провери отново скоро.'
						: 'Все още няма проведени събития тук.'}
				</p>
			</div>
		{:else}
			<div class="event-grid">
				{#each list as ev (ev.id)}
					<a href="/sabitiya/{ev.id}" class="event-card">
						<div class="event-card__cover" class:event-card__cover--photo={!!ev.cover_image} style={coverStyle(ev)}>
							{#if !ev.cover_image}
								{#if ev.num}<span class="event-card__num">{ev.num}</span>{/if}
								<p class="event-card__title">{ev.title}</p>
							{/if}
						</div>
						<div class="event-card__meta">
							{#if ev.type}<span class="event-card__type">{ev.type}</span>{/if}
							{#if ev.date}<span class="event-card__date">{ev.date}</span>{/if}
						</div>
						{#if ev.cover_image}
							<p class="event-card__title event-card__title--below">{ev.title}</p>
						{/if}
					</a>
				{/each}
			</div>
		{/if}
	</div>
</section>

<!-- CTA -->
<section class="cta-band">
	<div class="cta-band__inner container">
		<p class="section-tag">Не намираш подходящо?</p>
		<h2>Свържи се с<br /><em>Кристина</em></h2>
		<p>Кристина организира и индивидуални сесии и обучения — пиши за повече информация.</p>
		<a href="/kontakti" class="btn btn-primary">Свържи се</a>
	</div>
</section>

<style>
	/* PAGE HERO */
	.page-hero {
		padding: calc(var(--nav-h) + 44px) 0 56px;
		text-align: center;
		border-bottom: 1px solid var(--border);
	}

	.page-hero__inner {
		max-width: 800px;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.page-hero h1 {
		line-height: 1.04;
		margin-bottom: 26px;
	}

	.page-hero h1 em {
		color: var(--secondary);
	}

	.page-hero__divider {
		width: 52px;
		height: 1px;
		background: var(--secondary);
		opacity: 0.35;
		margin-bottom: 22px;
	}

	.page-hero__quote {
		font-family: var(--heading-font);
		font-size: 1.35rem;
		font-style: italic;
		color: var(--text-muted);
		line-height: 1.65;
		max-width: 520px;
		margin-bottom: 14px;
	}

	.page-hero__signature {
		height: 46px;
		width: auto;
		margin-bottom: 28px;
		opacity: 0.8;
		mix-blend-mode: multiply;
	}

	.page-hero__meta {
		display: flex;
		align-items: center;
		gap: 18px;
		font-size: 0.7rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--secondary);
	}

	.page-hero__dot {
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background: var(--secondary);
		opacity: 0.45;
	}

	/* GRID SECTION */
	.grid-section {
		padding: 56px 0 100px;
	}

	.grid-section__inner {
		max-width: 1060px;
	}

	/* TABS */
	.tabs {
		display: flex;
		gap: 8px;
		margin-bottom: 44px;
	}

	.tab {
		padding: 10px 24px;
		border-radius: 100px;
		border: 1px solid var(--border);
		background: none;
		font-size: 0.78rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-muted);
		cursor: pointer;
		transition: all 0.22s ease;
	}

	.tab:hover {
		border-color: var(--secondary);
		color: var(--secondary);
	}

	.tab--active {
		background: var(--secondary);
		border-color: var(--secondary);
		color: #fff;
	}

	/* EMPTY STATE */
	.empty {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		padding: 80px 24px;
		gap: 16px;
		background: var(--card-bg);
		border-radius: var(--radius);
	}

	.empty__label {
		font-size: 0.7rem;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--secondary);
	}

	.empty__text {
		font-size: 0.95rem;
		color: var(--text-muted);
		line-height: 1.85;
		max-width: 400px;
	}

	/* EVENT GRID */
	.event-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 32px;
	}

	.event-card {
		display: flex;
		flex-direction: column;
		text-decoration: none;
		transition: transform 0.3s ease;
	}

	.event-card:hover {
		transform: translateY(-4px);
	}

	.event-card__cover {
		aspect-ratio: 3 / 4;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		padding: 28px 24px;
		position: relative;
		overflow: hidden;
		border-radius: var(--radius);
	}

	.event-card__cover::before {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(180deg, rgba(0, 0, 0, 0) 40%, rgba(0, 0, 0, 0.28) 100%);
		pointer-events: none;
	}

	.event-card__cover--photo {
		aspect-ratio: 16 / 9;
		padding: 0;
	}

	.event-card__cover--photo::before {
		display: none;
	}

	.event-card__num {
		position: absolute;
		top: 18px;
		left: 20px;
		font-family: var(--heading-font);
		font-size: 1.4rem;
		font-style: italic;
		color: #fff;
		opacity: 0.85;
		z-index: 1;
	}

	.event-card__title {
		font-family: var(--heading-font);
		font-size: clamp(1.3rem, 2vw, 1.6rem);
		font-weight: 400;
		color: #fff;
		line-height: 1.25;
		position: relative;
		z-index: 1;
	}

	.event-card__title--below {
		color: var(--text);
		margin-top: 6px;
	}

	.event-card__meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 14px 2px 0;
	}

	.event-card__type {
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--secondary);
	}

	.event-card__date {
		font-size: 0.78rem;
		color: var(--text-muted);
		font-style: italic;
		text-align: right;
	}

	/* CTA */
	.cta-band {
		background: #e3ddd6;
		padding: 100px 0;
		text-align: center;
		border-top: 1px solid var(--border);
	}

	.cta-band__inner {
		max-width: 560px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 20px;
	}

	.cta-band h2 {
		font-size: 3.4rem;
		line-height: 1.15;
	}

	.cta-band h2 em {
		color: var(--secondary);
	}

	.cta-band p {
		font-size: 0.92rem;
		color: var(--text-muted);
		max-width: 420px;
		line-height: 1.85;
	}

	/* RESPONSIVE */
	@media (max-width: 900px) {
		.page-hero__quote {
			font-size: 1.1rem;
		}

		.grid-section {
			padding: 48px 0 72px;
		}

		.event-grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 24px;
		}

		.cta-band h2 {
			font-size: 2.6rem;
		}
	}

	@media (max-width: 560px) {
		.event-grid {
			grid-template-columns: 1fr;
		}

		.cta-band h2 {
			font-size: 2.2rem;
		}
	}
</style>
