<script>
	import { coverStyle } from '$lib/eventCover.js';

	let { data } = $props();

	const reviews = [
		{
			text: 'Спомних си и приех миналото си и себе си. Осъзнах, че не съм счупена и сбъркана. Че с мен всичко е наред и съм свободна да съм си себе си без да търся нечие одобрение отвън. От теб научих какво е състрадание и самосъстрадание. Оказаха се много важни за моя път.',
			name: 'С. Димитрова'
		},
		{
			text: 'Придобих самоувереност и любов към себе си. Интегрирах вътрешен нежен глас, грижовен. Спрях да търся спасение от други хора и започнах да изграждам вътрешна сила. Осъзнах, че съм прекрасна жена, жена която може!',
			name: 'Цветелина Ц.'
		},
		{
			text: 'Добих правилната самооценка и това ми даде сила и енергия да правя нещата които мога и обичам. Осъзнах кой съм, какво мога, какво искам и как да го постигна.',
			name: 'Светослав Партенев'
		},
		{
			text: 'Разбрах че мога да имам всичко — и лечението, и духовното, и материалното и семейството и всичко това в един живот, без да трябва да жертвам едното заради другото. Отворих се към майка ми, казах й за първи път в живота ми, че я обичам, започнах да получавам и приемам неща от нея. А в последствие и от другите жени в живота ми.',
			name: 'Ивайло Н.'
		},
		{
			text: 'Чувствах се тревожен и несигурен в себе си. Търсех повече вътрешно спокойствие и стабилност в ежедневието си. Поех отговорност за себе си и започнах да обръщам внимание на емоциите си. Осъзнах, че съм достатъчен. Най-ценни бяха личните примери, както и радикалната промяна на гледната точка.',
			name: 'Д. Христов'
		},
		{
			text: 'Бях объркана по пътя към себе си. Търсех любов. Разбрах коя съм. Оцених себе си. Обичам се. Осъзнах, че любовта е в нас, а не извън нас.',
			name: 'Мая Петкова'
		}
	];

	let reviewPage = $state(0);
	const perPage = 3;
	const totalPages = $derived(Math.ceil(reviews.length / perPage));
	const visibleReviews = $derived(
		reviews.slice(reviewPage * perPage, reviewPage * perPage + perPage)
	);
</script>

<svelte:head>
	<title>Кристина Дойчинова — Ментор</title>
	<meta
		name="description"
		content="Свободата започва със себепознанието. Кристина Дойчинова — ментор психо-емоционални динамики. Индивидуални срещи и групови събития."
	/>
	<meta property="og:title" content="Кристина Дойчинова — Ментор" />
	<meta
		property="og:description"
		content="Свободата започва със себепознанието. Кристина Дойчинова — ментор психо-емоционални динамики. Индивидуални срещи и групови събития."
	/>
	<meta property="og:url" content="https://kristinadoychinova.com/" />
	<meta property="og:image" content="https://kristinadoychinova.com/photos/hero.webp" />
	<meta property="og:image:alt" content="Кристина Дойчинова — ментор психо-емоционални динамики" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Кристина Дойчинова — Ментор" />
	<meta
		name="twitter:description"
		content="Свободата започва със себепознанието. Кристина Дойчинова — ментор психо-емоционални динамики. Индивидуални срещи и групови събития."
	/>
	<meta name="twitter:image" content="https://kristinadoychinova.com/photos/hero.webp" />
</svelte:head>

<!-- HERO -->
<section class="hero">
	<div class="hero__img" aria-hidden="true">
		<img src="/photos/hero.webp" alt="" fetchpriority="high" decoding="sync" />
	</div>
	<div class="hero__content">
		<div class="hero__text">
			<p class="hero__tag section-tag">Ментор</p>
			<h1 class="hero__heading">
				Кристина<br /><em>Дойчинова</em>
			</h1>
			<div class="hero__actions">
				<a href="/kontakti" class="btn btn-primary">Запиши среща</a>
				<a href="#za-kristina" class="btn btn-outline">За Кристина</a>
			</div>
		</div>
	</div>
</section>

<!-- INTRO QUOTE -->
<section class="quote-section">
	<div class="quote-section__inner container">
		<span class="quote-section__mark">"</span>
		<div class="quote-section__body">
			<p class="quote-section__text">
				Колкото по-дълбок мир откриваш в себе си, толкова повече хаос можеш да толерираш.
			</p>
			<img
				src="/logos/logo-black-name.png"
				alt="Кристина Дойчинова"
				class="quote-section__signature"
			/>
		</div>
	</div>
</section>

<!-- 3 SERVICE CARDS -->
<section class="services">
	<div class="services__inner container">
		<a href="/lichni-sreshti" class="svc-card">
			<div class="svc-card__img">
				<img src="/photos/lichni-sreshti.webp" alt="Лични срещи" loading="lazy" />
			</div>
			<div class="svc-card__body">
				<h3 class="svc-card__title">Лични срещи</h3>
				<p class="svc-card__desc">
					Всяко човешко същество има способността да създава своята опитност по безброй начини. Ще
					ти помогна да откриеш твоите.
				</p>
				<span class="svc-card__link">Научи повече →</span>
			</div>
		</a>
		<a href="/sabitiya" class="svc-card">
			<div class="svc-card__img">
				<img src="/photos/sabitiya.webp" alt="Групи и уъркшопи" loading="lazy" />
			</div>
			<div class="svc-card__body">
				<h3 class="svc-card__title">Групи & уъркшопи</h3>
				<p class="svc-card__desc">
					Споделено пространство за учене и откриване на личния път към щастие и вътрешен мир.
				</p>
				<span class="svc-card__link">Виж събитията →</span>
			</div>
		</a>
		<a href="/za-kristina" class="svc-card" id="za-kristina">
			<div class="svc-card__img">
				<img src="/photos/kristina-presenting.webp" alt="За Кристина" loading="lazy" />
			</div>
			<div class="svc-card__body">
				<h3 class="svc-card__title">За Кристина</h3>
				<p class="svc-card__desc">
					Моята работа е да разбереш собствените си модели и вътрешни динамики, така че да намериш
					свобода.
				</p>
				<span class="svc-card__link">Прочети повече →</span>
			</div>
		</a>
	</div>
</section>

<!-- СЪБИТИЯ -->
<section class="blog-section">
	<div class="blog-section__inner container">
		<div class="blog-section__header">
			<div>
				<p class="section-tag">Събития</p>
				<h2>Предстоящи<br /><em>срещи и уебинари</em></h2>
			</div>
			<a href="/sabitiya" class="blog-section__all">Виж всички →</a>
		</div>
		{#if data.upcomingEvents.length === 0}
			<div class="blog-section__empty">
				<p>Скоро тук ще намериш предстоящи събития и уебинари.</p>
				<a href="/sabitiya" class="btn btn-outline">Събития</a>
			</div>
		{:else}
			<div class="events-teaser-grid">
				{#each data.upcomingEvents as ev (ev.id)}
					<a href="/sabitiya/{ev.id}" class="event-teaser-card">
						<div
							class="event-teaser-card__cover"
							class:event-teaser-card__cover--photo={!!ev.cover_image}
							style={coverStyle(ev)}
						>
							{#if !ev.cover_image}
								{#if ev.num}<span class="event-teaser-card__num">{ev.num}</span>{/if}
								<p class="event-teaser-card__title">{ev.title}</p>
							{/if}
						</div>
						<div class="event-teaser-card__meta">
							{#if ev.type}<span>{ev.type}</span>{/if}
							{#if ev.date}<span>{ev.date}</span>{/if}
						</div>
						{#if ev.cover_image}
							<p class="event-teaser-card__title event-teaser-card__title--below">{ev.title}</p>
						{/if}
					</a>
				{/each}
			</div>
		{/if}
	</div>
</section>

<!-- ОТЗИВИ -->
<section class="reviews-section">
	<div class="reviews-section__inner container">
		<div class="reviews-section__header">
			<p class="section-tag">Отзиви</p>
			<h2>Какво казват другите<br /><em>за срещата си с Кристина</em></h2>
		</div>
		<div class="reviews-track">
			{#each visibleReviews as r}
				<div class="review-card">
					<span class="review-card__mark">"</span>
					<p class="review-card__text">{r.text}</p>
					<p class="review-card__name">— {r.name}</p>
				</div>
			{/each}
		</div>
		<div class="reviews-section__footer">
			<div class="reviews-dots">
				{#each Array(totalPages) as _, i}
					<button
						class="reviews-dot"
						class:reviews-dot--active={i === reviewPage}
						onclick={() => (reviewPage = i)}
						aria-label="Страница {i + 1}"
					></button>
				{/each}
			</div>
			<div class="reviews-arrows">
				<button
					class="reviews-arrow"
					onclick={() => reviewPage--}
					disabled={reviewPage === 0}
					aria-label="Предишни отзиви"
				>
					<svg width="20" height="20" viewBox="0 0 22 22" fill="none">
						<path
							d="M17.5 11h-13M10 5L4.5 11 10 17"
							stroke="currentColor"
							stroke-width="1.5"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
				</button>
				<button
					class="reviews-arrow"
					onclick={() => reviewPage++}
					disabled={reviewPage === totalPages - 1}
					aria-label="Следващи отзиви"
				>
					<svg width="20" height="20" viewBox="0 0 22 22" fill="none">
						<path
							d="M4.5 11h13M12 5l5.5 6L12 17"
							stroke="currentColor"
							stroke-width="1.5"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
				</button>
			</div>
		</div>
	</div>
</section>

<style>
	/* ======= HERO ======= */
	.hero {
		position: relative;
		min-height: 100vh;
		overflow: hidden;
	}

	.hero__img {
		position: absolute;
		top: var(--nav-h);
		left: 0;
		right: 0;
		bottom: 0;
		overflow: hidden;
	}

	.hero__img img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 82% top;
	}

	.hero__content {
		position: relative;
		z-index: 1;
		min-height: 100vh;
		display: flex;
		align-items: center;
		background: linear-gradient(
			to right,
			rgba(237, 234, 229, 0.88) 0%,
			rgba(237, 234, 229, 0.72) 28%,
			rgba(237, 234, 229, 0.3) 52%,
			rgba(237, 234, 229, 0) 68%
		);
	}

	.hero__text {
		display: flex;
		flex-direction: column;
		padding: calc(var(--nav-h) + 80px) 80px 80px;
		max-width: 580px;
	}

	.hero__tag {
		margin-bottom: 22px;
	}

	.hero__heading {
		font-size: clamp(3.4rem, 5.5vw, 5.8rem);
		line-height: 1.08;
		margin-bottom: 28px;
		color: var(--text);
	}

	.hero__heading em {
		color: var(--secondary);
		font-style: italic;
	}

	.hero__actions {
		display: flex;
		gap: 16px;
		flex-wrap: wrap;
	}

	/* ======= QUOTE ======= */
	.quote-section {
		padding: 56px 0;
		border-top: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.quote-section__inner {
		display: flex;
		align-items: flex-start;
		gap: 20px;
		max-width: 860px;
	}

	.quote-section__mark {
		font-family: var(--heading-font);
		font-size: 6rem;
		line-height: 0.7;
		color: var(--secondary);
		opacity: 0.5;
		flex-shrink: 0;
		margin-top: 8px;
	}

	.quote-section__body {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
	}

	.quote-section__text {
		font-family: var(--heading-font);
		font-size: clamp(1.5rem, 2.8vw, 2.1rem);
		font-style: italic;
		font-weight: 400;
		color: var(--text);
		line-height: 1.55;
	}

	.quote-section__signature {
		height: 52px;
		width: auto;
		margin-top: 18px;
		opacity: 0.82;
		mix-blend-mode: multiply;
	}

	/* ======= 3 SERVICE CARDS ======= */
	.services {
		padding: 90px 0 100px;
	}

	.services__inner {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 28px;
		max-width: 1200px;
	}

	.svc-card {
		display: flex;
		flex-direction: column;
		background: var(--card-bg);
		border-radius: var(--radius);
		overflow: hidden;
		text-decoration: none;
		transition:
			transform 0.35s ease,
			box-shadow 0.35s ease;
		box-shadow: 0 2px 16px rgba(77, 39, 39, 0.07);
	}

	.svc-card:hover {
		transform: translateY(-6px);
		box-shadow: 0 16px 48px rgba(77, 39, 39, 0.14);
	}

	.svc-card__img {
		width: 100%;
		aspect-ratio: 3 / 2;
		flex-shrink: 0;
		position: relative;
		overflow: hidden;
	}

	.svc-card__img img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.svc-card__body {
		padding: 28px 32px 36px;
		display: flex;
		flex-direction: column;
		gap: 12px;
		flex: 1;
	}

	.svc-card__title {
		font-family: var(--heading-font);
		font-size: 1.9rem;
		font-weight: 400;
		color: var(--text);
		line-height: 1.15;
	}

	.svc-card__desc {
		font-size: 0.97rem;
		color: #6a5f5c;
		line-height: 1.7;
		flex: 1;
	}

	.svc-card__link {
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--secondary);
		margin-top: 4px;
		transition: opacity 0.2s;
	}

	.svc-card:hover .svc-card__link {
		opacity: 0.7;
	}

	/* ======= ПУБЛИКАЦИИ ======= */
	.blog-section {
		padding: 90px 0 100px;
		border-top: 1px solid var(--border);
		background: #e8e3dc;
	}

	.blog-section__inner {
		max-width: 1200px;
	}

	.blog-section__header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		margin-bottom: 52px;
	}

	.blog-section__header h2 {
		font-size: clamp(2.2rem, 3.8vw, 3.4rem);
		line-height: 1.1;
		margin-top: 14px;
	}

	.blog-section__header h2 em {
		color: var(--secondary);
		font-style: italic;
	}

	.blog-section__all {
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--secondary);
		padding-bottom: 8px;
		transition: opacity 0.2s;
	}

	.blog-section__all:hover {
		opacity: 0.7;
	}

	.blog-section__empty {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		padding: 64px 24px;
		gap: 24px;
		background: rgba(255, 255, 255, 0.5);
		border-radius: var(--radius);
	}

	.blog-section__empty p {
		font-family: var(--heading-font);
		font-size: 1.3rem;
		font-style: italic;
		color: var(--text);
	}

	/* EVENTS TEASER GRID */
	.events-teaser-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 28px;
	}

	.event-teaser-card {
		display: flex;
		flex-direction: column;
		text-decoration: none;
		transition: transform 0.3s ease;
	}

	.event-teaser-card:hover {
		transform: translateY(-4px);
	}

	.event-teaser-card__cover {
		aspect-ratio: 4 / 3;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		padding: 24px 22px;
		position: relative;
		overflow: hidden;
		border-radius: var(--radius);
	}

	.event-teaser-card__cover::before {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(180deg, rgba(0, 0, 0, 0) 40%, rgba(0, 0, 0, 0.3) 100%);
		pointer-events: none;
	}

	.event-teaser-card__cover--photo {
		aspect-ratio: 16 / 9;
		padding: 0;
	}

	.event-teaser-card__cover--photo::before {
		display: none;
	}

	.event-teaser-card__num {
		position: absolute;
		top: 16px;
		left: 18px;
		font-family: var(--heading-font);
		font-size: 1.2rem;
		font-style: italic;
		color: #fff;
		opacity: 0.85;
		z-index: 1;
	}

	.event-teaser-card__title {
		font-family: var(--heading-font);
		font-size: 1.2rem;
		font-weight: 400;
		color: #fff;
		line-height: 1.25;
		position: relative;
		z-index: 1;
	}

	.event-teaser-card__title--below {
		color: var(--text);
		margin-top: 6px;
	}

	.event-teaser-card__meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 12px 2px 0;
		font-size: 0.72rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--text-muted);
	}

	/* ======= ОТЗИВИ ======= */
	.reviews-section {
		padding: 90px 0 100px;
		border-top: 1px solid var(--border);
	}

	.reviews-section__inner {
		max-width: 1140px;
	}

	.reviews-section__header {
		margin-bottom: 52px;
	}

	.reviews-section__header h2 {
		font-size: clamp(2.2rem, 3.8vw, 3.4rem);
		line-height: 1.1;
		margin-top: 14px;
	}

	.reviews-section__header h2 em {
		color: var(--secondary);
		font-style: italic;
	}

	.reviews-track {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 28px;
		align-items: stretch;
	}

	.review-card {
		background: var(--card-bg);
		border-radius: var(--radius);
		padding: 42px 38px 44px;
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.review-card__mark {
		font-family: var(--heading-font);
		font-size: 3.4rem;
		line-height: 0.6;
		color: var(--secondary);
		opacity: 0.25;
	}

	.review-card__text {
		font-family: var(--heading-font);
		font-size: 1.15rem;
		font-style: italic;
		color: var(--text);
		line-height: 1.65;
		flex: 1;
		display: -webkit-box;
		-webkit-line-clamp: 7;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.review-card__name {
		font-size: 0.8rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text-muted);
	}

	.reviews-section__footer {
		margin-top: 36px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.reviews-dots {
		display: flex;
		gap: 10px;
		align-items: center;
	}

	.reviews-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		border: 1px solid var(--secondary);
		background: transparent;
		cursor: pointer;
		padding: 0;
		transition: background 0.22s ease;
		opacity: 0.4;
	}

	.reviews-dot--active {
		background: var(--secondary);
		opacity: 1;
	}

	.reviews-arrows {
		display: flex;
		gap: 10px;
	}

	.reviews-arrow {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		border: 1px solid var(--border);
		background: transparent;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		color: var(--secondary);
		transition:
			background 0.25s ease,
			color 0.25s ease,
			opacity 0.25s ease;
	}

	.reviews-arrow:hover:not(:disabled) {
		background: var(--secondary);
		color: #fff;
	}

	.reviews-arrow:disabled {
		opacity: 0.25;
		cursor: default;
	}

	/* ======= RESPONSIVE ======= */
	@media (max-width: 900px) {
		.hero {
			display: flex;
			flex-direction: column;
			min-height: 0;
			padding-top: var(--nav-h);
		}

		.hero__img {
			position: relative;
			inset: auto;
			height: 62vw;
			min-height: 240px;
			order: -1;
			flex-shrink: 0;
		}

		.hero__content {
			min-height: 0;
			background: none;
		}

		.hero__text {
			padding: 48px 24px 64px;
			max-width: 100%;
		}

		.services__inner {
			grid-template-columns: 1fr;
			max-width: 480px;
			margin: 0 auto;
		}

		.svc-card__img {
			aspect-ratio: 16 / 9;
		}

		.blog-section__header {
			flex-direction: column;
			align-items: flex-start;
			gap: 12px;
		}

		.events-teaser-grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 20px;
		}

		.reviews-track {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 640px) {
		.services__inner {
			max-width: 100%;
		}

		.events-teaser-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
