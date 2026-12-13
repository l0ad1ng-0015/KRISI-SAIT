<script>
	import { pubCoverStyle } from '$lib/eventCover.js';

	let { data } = $props();
	const pub = data.pub;

	const dateStr = pub.created_at
		? new Date(pub.created_at).toLocaleDateString('bg-BG', { day: 'numeric', month: 'long', year: 'numeric' })
		: '';
</script>

<svelte:head>
	<title>{pub.title} — Кристина Дойчинова | Ментор</title>
	<meta name="description" content={(pub.excerpt || '').slice(0, 160)} />
	<meta property="og:title" content="{pub.title} — Кристина Дойчинова" />
	<meta property="og:description" content={(pub.excerpt || '').slice(0, 160)} />
	<meta property="og:url" content="https://kristinadoychinova.com/spodeliane/{pub.id}" />
</svelte:head>

<!-- BANNER -->
<section class="banner" style={pubCoverStyle(pub)}></section>

<!-- HEAD -->
<section class="detail-head">
	<div class="detail-head__inner container">
		<a href="/spodeliane" class="back-link">← Всички публикации</a>

		<h1>{pub.title}</h1>

		<div class="detail-head__facts">
			<span>{pub.author}</span>
			{#if dateStr}
				<span class="dot" aria-hidden="true"></span>
				<span>{dateStr}</span>
			{/if}
		</div>
	</div>
</section>

<!-- BODY -->
<section class="detail-body">
	<div class="detail-body__inner container">
		{#if pub.content_paras?.length}
			{#each pub.content_paras as p}
				<p class="section-p">{p}</p>
			{/each}
		{:else if pub.excerpt}
			<p class="section-p">{pub.excerpt}</p>
		{:else}
			<p class="section-p placeholder">Текстът на тази публикация предстои да бъде добавен.</p>
		{/if}

		{#if pub.href}
			<a href={pub.href} target="_blank" rel="noopener noreferrer" class="btn btn-outline external-link">
				Виж повече →
			</a>
		{/if}
	</div>
</section>

<style>
	/* BANNER */
	.banner {
		margin-top: var(--nav-h);
		height: 220px;
	}

	/* HEAD */
	.detail-head {
		border-bottom: 1px solid var(--border);
		padding: 32px 0 40px;
	}

	.detail-head__inner {
		max-width: 760px;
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

	.detail-head h1 {
		font-family: var(--heading-font);
		font-size: clamp(2.1rem, 4.2vw, 3.1rem);
		font-weight: 400;
		line-height: 1.12;
		color: var(--text);
		margin-bottom: 16px;
	}

	.detail-head__facts {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px;
		font-size: 0.78rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-muted);
	}

	.dot {
		width: 3px;
		height: 3px;
		border-radius: 50%;
		background: var(--text-muted);
		opacity: 0.6;
	}

	/* BODY */
	.detail-body {
		padding: 56px 0 100px;
	}

	.detail-body__inner {
		max-width: 760px;
	}

	.section-p {
		font-size: 1rem;
		color: var(--text-muted);
		line-height: 1.9;
		margin-bottom: 18px;
	}

	.section-p.placeholder {
		font-style: italic;
	}

	.external-link {
		margin-top: 12px;
	}

	@media (max-width: 700px) {
		.banner {
			height: 140px;
		}
	}
</style>
