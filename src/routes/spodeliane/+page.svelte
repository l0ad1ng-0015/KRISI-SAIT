<script>
	import { pubCoverStyle } from '$lib/eventCover.js';

	let { data } = $props();
	const publications = data.publications;
</script>

<svelte:head>
	<title>Публикации — Кристина Дойчинова | Ментор</title>
	<meta
		name="description"
		content="Статии и публикации от Кристина Дойчинова — ментор психо-емоционални динамики. Размисли за вътрешния мир, автентичността и психо-емоционалните динамики."
	/>
	<meta property="og:title" content="Публикации — Кристина Дойчинова" />
	<meta
		property="og:description"
		content="Статии и публикации от Кристина Дойчинова — ментор психо-емоционални динамики. Размисли за вътрешния мир, автентичността и психо-емоционалните динамики."
	/>
	<meta property="og:url" content="https://kristinadoychinova.com/spodeliane" />
	<meta property="og:image" content="https://kristinadoychinova.com/photos/kristina-yellow-blouse.webp" />
	<meta property="og:image:alt" content="Публикации от Кристина Дойчинова" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Публикации — Кристина Дойчинова" />
	<meta
		name="twitter:description"
		content="Статии и публикации от Кристина Дойчинова — ментор психо-емоционални динамики. Размисли за вътрешния мир, автентичността и психо-емоционалните динамики."
	/>
	<meta name="twitter:image" content="https://kristinadoychinova.com/photos/kristina-yellow-blouse.webp" />
</svelte:head>

<!-- PAGE HERO -->
<section class="page-hero">
	<div class="page-hero__bg" aria-hidden="true">
		<img src="/photos/kristina-portrait.webp" alt="" fetchpriority="high" />
	</div>
	<div class="page-hero__overlay">
		<div class="page-hero__inner container">
			<h1>Спо<em>деляне</em></h1>
			<div class="page-hero__divider" aria-hidden="true"></div>
			<p class="page-hero__desc">
				„На нас не ни липсват нито желание, нито способности да разрешим своята ситуация. Нужна ни е яснота и прозрение."
			</p>
		</div>
	</div>
</section>

<!-- GRID -->
<section class="grid-section">
	<div class="grid-section__inner container">
		{#if publications.length === 0}
			<div class="empty">
				<p class="empty__label">Скоро</p>
				<p class="empty__text">Публикациите предстоят. Абонирай се за бюлетина, за да бъдеш първи/а информиран/а.</p>
			</div>
		{:else}
			<div class="pub-grid">
				{#each publications as pub (pub.id)}
					<a href="/spodeliane/{pub.id}" class="pub-card">
						<div class="pub-card__cover" class:pub-card__cover--photo={!!pub.cover_image} style={pubCoverStyle(pub)}>
							{#if !pub.cover_image}
								<p class="pub-card__title">{pub.title}</p>
							{/if}
						</div>
						<div class="pub-card__meta">
							<span class="pub-card__author">{pub.author}</span>
						</div>
						{#if pub.cover_image}
							<p class="pub-card__title pub-card__title--below">{pub.title}</p>
						{/if}
						{#if pub.excerpt}<p class="pub-card__excerpt">{pub.excerpt}</p>{/if}
					</a>
				{/each}
			</div>
		{/if}
	</div>
</section>

<style>
	/* PAGE HERO */
	.page-hero {
		position: relative;
		min-height: 55vh;
		overflow: hidden;
		border-bottom: 1px solid var(--border);
	}

	.page-hero__bg {
		position: absolute;
		inset: 0;
	}

	.page-hero__bg img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center top;
	}

	.page-hero__overlay {
		position: relative;
		z-index: 1;
		min-height: 55vh;
		display: flex;
		align-items: center;
		background: linear-gradient(to right, rgba(237, 234, 229, 0.82) 0%, rgba(237, 234, 229, 0.68) 35%, rgba(237, 234, 229, 0.3) 60%, transparent 80%);
	}

	.page-hero__inner {
		max-width: 760px;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		padding: calc(var(--nav-h) + 60px) 80px 80px;
	}

	.page-hero h1 {
		font-size: clamp(3.8rem, 8vw, 7rem);
		line-height: 1.04;
		margin-bottom: 44px;
	}

	.page-hero h1 em {
		color: var(--secondary);
		font-style: italic;
	}

	.page-hero__divider {
		width: 52px;
		height: 1px;
		background: var(--secondary);
		opacity: 0.35;
		margin-bottom: 36px;
	}

	.page-hero__desc {
		font-family: var(--heading-font);
		font-size: clamp(1.1rem, 2vw, 1.4rem);
		font-style: italic;
		color: var(--text);
		line-height: 1.65;
		max-width: 480px;
	}

	/* GRID */
	.grid-section {
		padding: 80px 0 120px;
	}

	.grid-section__inner {
		max-width: 1060px;
	}

	/* EMPTY STATE */
	.empty {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		padding: 80px 24px;
		gap: 16px;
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

	/* PUBLICATION GRID */
	.pub-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 32px;
	}

	.pub-card {
		display: flex;
		flex-direction: column;
		gap: 0;
		text-decoration: none;
		transition: transform 0.3s ease;
	}

	.pub-card:hover {
		transform: translateY(-4px);
	}

	/* Book cover */
	.pub-card__cover {
		aspect-ratio: 3 / 4;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 36px 28px;
		position: relative;
		overflow: hidden;
		border-radius: var(--radius);
	}

	.pub-card__cover::before {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(160deg, rgba(255,255,255,0.08) 0%, transparent 60%);
		pointer-events: none;
	}

	.pub-card__cover--photo {
		padding: 0;
	}

	.pub-card__cover--photo::before {
		display: none;
	}

	.pub-card__title {
		font-family: var(--heading-font);
		font-size: clamp(1.4rem, 2vw, 1.8rem);
		font-weight: 400;
		font-style: italic;
		color: rgba(42, 37, 36, 0.85);
		text-align: center;
		line-height: 1.35;
		position: relative;
		z-index: 1;
	}

	.pub-card__title--below {
		color: var(--text);
		text-align: left;
		margin-top: 6px;
	}

	/* Meta below cover */
	.pub-card__meta {
		padding: 16px 4px 0;
		border-top: 1px solid var(--border);
		margin-top: 0;
	}

	.pub-card__author {
		font-size: 0.68rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--text-muted);
	}

	.pub-card__excerpt {
		font-size: 0.85rem;
		color: var(--text-muted);
		line-height: 1.7;
		margin-top: 10px;
		display: -webkit-box;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	/* RESPONSIVE */
	@media (max-width: 900px) {
		.page-hero {
			padding: calc(var(--nav-h) + 48px) 0 64px;
		}

		.pub-grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 24px;
		}
	}

	@media (max-width: 560px) {
		.pub-grid {
			grid-template-columns: 1fr 1fr;
			gap: 16px;
		}
	}
</style>
