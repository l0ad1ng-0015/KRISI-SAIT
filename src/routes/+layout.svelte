<script>
	import '../app.css';
	import { page } from '$app/state';
	import { onMount } from 'svelte';

	let { children } = $props();

	let scrolled = $state(false);
	let mobileOpen = $state(false);

	const isAdmin = $derived(page.url.pathname.startsWith('/admin'));

	let subEmail = $state('');
	let subStatus = $state(''); // '' | 'loading' | 'success' | 'error'
	let subError = $state('');

	const subscribe = async (e) => {
		e.preventDefault();
		if (!subEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(subEmail)) {
			subStatus = 'error';
			subError = 'Въведи валиден имейл.';
			return;
		}
		subStatus = 'loading';
		try {
			const res = await fetch('/api/subscribe', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email: subEmail })
			});
			const data = await res.json();
			if (data.success) {
				subStatus = 'success';
				subEmail = '';
			} else {
				subStatus = 'error';
				subError = data.error || 'Грешка. Опитай отново.';
			}
		} catch {
			subStatus = 'error';
			subError = 'Грешка. Опитай отново.';
		}
	};

	const links = [
		{ href: '/', label: 'Начало' },
		{ href: '/lichni-sreshti', label: 'Лични срещи' },
		{ href: '/sabitiya', label: 'Събития' },
		{ href: '/za-kristina', label: 'За Кристина' },
		{ href: '/spodeliane', label: 'Споделяне' },
		{ href: '/kontakti', label: 'Контакти' }
	];

	// Schema.org JSON-LD — helps Google understand Kristina is a therapist in Sofia
	const ldJson = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Person',
		'@id': 'https://kristinadoychinova.com/#kristina',
		name: 'Кристина Дойчинова',
		jobTitle: 'Ментор',
		url: 'https://kristinadoychinova.com',
		telephone: '+359888900983',
		email: 'kristinadoychinova@innerself.bg',
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'София',
			addressCountry: 'BG'
		},
		description:
			'Ментор психо-емоционални динамики в София — индивидуални сесии, обучения и групова работа.',
		knowsAbout: ['Психотерапия', 'Хипнотерапия', 'Медитация', 'Личностно развитие'],
		sameAs: [
			'https://www.facebook.com/KristinaDoychinovaTherapy',
			'https://www.instagram.com/kristina_doychinova',
			'https://open.spotify.com/show/033Sgk4f8M40jun93qTTFr',
			'https://youtube.com/@kristinabogdanova-doychino-lov'
		]
	});

	onMount(() => {
		const onScroll = () => {
			scrolled = window.scrollY > 40;
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	<link rel="canonical" href="https://kristinadoychinova.com{page.url.pathname}" />
	<title>Кристина Дойчинова — Ментор</title>
	<meta
		name="description"
		content="Кристина Дойчинова — ментор психо-емоционални динамики. Индивидуални сесии, обучения и групова работа."
	/>
	<!-- Open Graph defaults (pages override og:title and og:description) -->
	<meta property="og:site_name" content="Кристина Дойчинова" />
	<meta property="og:locale" content="bg_BG" />
	<meta property="og:type" content="website" />
	<!-- Schema.org JSON-LD -->
	{@html `<script type="application/ld+json">${ldJson}</script>`}
</svelte:head>

{#if !isAdmin}
<header class="nav" class:nav--scrolled={scrolled}>
	<div class="nav__inner container">
		<a href="/" class="nav__logo">
			<img src="/logos/logo-black-initials.png" alt="Kristina Doychinova" class="nav__logo-img" />
		</a>

		<nav class="nav__links" class:nav__links--open={mobileOpen}>
			{#each links as { href, label }}
				<a
					{href}
					class="nav__link"
					class:nav__link--active={page.url.pathname === href}
					onclick={() => (mobileOpen = false)}>{label}</a
				>
			{/each}
		</nav>

		<a href="/kontakti" class="nav__cta btn btn-primary">Запиши среща</a>

		<button
			class="nav__burger"
			class:nav__burger--open={mobileOpen}
			onclick={() => (mobileOpen = !mobileOpen)}
			aria-label="Меню"
		>
			<span></span><span></span><span></span>
		</button>
	</div>
</header>
{/if}

<main>{@render children()}</main>

{#if !isAdmin}
<footer class="footer">
	<div class="footer__inner container">
		<div class="footer__top">
			<div class="footer__brand">
				<a href="/" class="footer__logo-link">
					<img src="/logos/logo-black-initials.png" alt="Kristina Doychinova" class="footer__logo-img" />
				</a>
				<p class="footer__tagline">
					Кристина Дойчинова<br /><em>Ментор</em>
				</p>
				<div class="footer__contact">
					<a href="tel:+359888900983">+359 888 900 983</a>
					<a href="mailto:kristinadoychinova@innerself.bg">kristinadoychinova@innerself.bg</a>
				</div>
			</div>

			<nav class="footer__nav">
				{#each links as { href, label }}
					<a {href} class="footer__link">{label}</a>
				{/each}
			</nav>

			<div class="footer__newsletter">
				<p class="section-tag" style="color: rgba(237,234,229,0.5);">Бюлетин</p>
				<p class="footer__newsletter-text">Абонирай се за новини, статии и предстоящи събития.</p>
				{#if subStatus === 'success'}
					<p class="footer__sub-ok">Благодаря! Провери имейла си за потвърждение.</p>
				{:else}
					<form class="footer__form" onsubmit={subscribe}>
						<input
							type="email"
							placeholder="твоят@имейл.com"
							class="footer__input"
							bind:value={subEmail}
							oninput={() => (subStatus = '')}
							disabled={subStatus === 'loading'}
						/>
						<button type="submit" class="btn btn-primary" disabled={subStatus === 'loading'}>
							{subStatus === 'loading' ? '...' : 'Абонирай се'}
						</button>
					</form>
					{#if subStatus === 'error'}
						<p class="footer__sub-err">{subError}</p>
					{/if}
				{/if}
				<div class="footer__social">
					<a href="https://www.facebook.com/KristinaDoychinovaTherapy" class="footer__social-link" target="_blank" rel="noopener noreferrer">Facebook</a>
					<a href="https://www.instagram.com/kristina_doychinova" class="footer__social-link" target="_blank" rel="noopener noreferrer">Instagram</a>
					<a href="https://open.spotify.com/show/033Sgk4f8M40jun93qTTFr" class="footer__social-link" target="_blank" rel="noopener noreferrer">Spotify</a>
					<a href="https://youtube.com/@kristinabogdanova-doychino-lov" class="footer__social-link" target="_blank" rel="noopener noreferrer">YouTube</a>
				</div>
			</div>
		</div>

		<div class="footer__logos">
			<span class="footer__logos-label">Членства & партньори</span>
			<div class="footer__logos-row">
				<img
					src="/logos/logo-holistic.png"
					alt="Институт за холистична психология"
					class="footer__logos-img footer__logos-img--sq"
				/>
				<img
					src="/logos/logo-iha.png"
					alt="International Hypnosis Association"
					class="footer__logos-img"
				/>
				<img src="/logos/logo-inner-self.png" alt="Inner Self" class="footer__logos-img" />
			</div>
		</div>

		<div class="footer__bottom">
			<p>© {new Date().getFullYear()} Кристина Дойчинова. Всички права запазени.</p>
			<div class="footer__legal">
				<a href="/privacy">Поверителност</a>
				<a href="/terms">Условия за ползване</a>
			</div>
		</div>
	</div>
</footer>
{/if}

<style>
	/* ======= NAVBAR ======= */
	.nav {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 100;
		height: var(--nav-h);
		background: var(--bg);
		border-bottom: 1px solid transparent;
		transition: border-color 0.3s ease;
	}

	.nav--scrolled {
		border-bottom-color: var(--border);
	}

	.nav__inner {
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.nav__logo {
		flex-shrink: 0;
		display: flex;
		align-items: center;
	}

	.nav__logo-img {
		height: 56px;
		width: auto;
		display: block;
		mix-blend-mode: multiply;
	}

	.nav__links {
		display: flex;
		align-items: center;
		gap: 38px;
	}

	.nav__link {
		font-family: var(--body-font);
		font-size: 0.76rem;
		font-weight: 400;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text);
		position: relative;
		padding-bottom: 3px;
		transition: color 0.2s;
	}

	.nav__link::after {
		content: '';
		position: absolute;
		bottom: -1px;
		left: 0;
		width: 0;
		height: 1px;
		background: var(--secondary);
		transition: width 0.25s ease;
	}

	.nav__link:hover::after,
	.nav__link--active::after {
		width: 100%;
	}

	.nav__link--active {
		color: var(--secondary);
	}

	/* Nav CTA button */
	.nav__cta {
		padding: 9px 22px;
		font-size: 0.72rem;
		flex-shrink: 0;
	}

	/* Hamburger */
	.nav__burger {
		display: none;
		flex-direction: column;
		gap: 5px;
		background: none;
		border: none;
		cursor: pointer;
		padding: 6px;
	}

	.nav__burger span {
		display: block;
		width: 24px;
		height: 1px;
		background: var(--text);
		transition: all 0.3s;
		transform-origin: center;
	}

	.nav__burger--open span:nth-child(1) {
		transform: translateY(6px) rotate(45deg);
	}
	.nav__burger--open span:nth-child(2) {
		opacity: 0;
	}
	.nav__burger--open span:nth-child(3) {
		transform: translateY(-6px) rotate(-45deg);
	}

	/* ======= FOOTER ======= */
	.footer {
		background: #201a19;
		color: rgba(237, 234, 229, 0.75);
		padding-top: 80px;
		padding-bottom: 40px;
	}

	.footer__top {
		display: grid;
		grid-template-columns: 1fr 1fr 1.3fr;
		gap: 60px;
		padding-bottom: 56px;
		border-bottom: 1px solid rgba(237, 234, 229, 0.1);
	}

	.footer__logo-link {
		display: inline-block;
		margin-bottom: 12px;
	}

	.footer__logo-img {
		height: 68px;
		width: auto;
		display: block;
		filter: invert(1);
		mix-blend-mode: screen;
		opacity: 0.85;
	}

	.footer__tagline {
		font-size: 0.85rem;
		line-height: 1.7;
		color: rgba(237, 234, 229, 0.5);
	}

	.footer__contact {
		display: flex;
		flex-direction: column;
		gap: 4px;
		margin-top: 14px;
	}

	.footer__contact a {
		font-size: 0.8rem;
		color: rgba(237, 234, 229, 0.55);
		transition: color 0.2s;
	}

	.footer__contact a:hover {
		color: rgba(237, 234, 229, 0.9);
	}

	.footer__tagline em {
		font-family: var(--heading-font);
		font-size: 0.95rem;
		font-style: italic;
	}

	.footer__nav {
		display: flex;
		flex-direction: column;
		gap: 13px;
		padding-top: 4px;
	}

	.footer__link {
		font-size: 0.78rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: rgba(237, 234, 229, 0.5);
		transition: color 0.2s;
	}
	.footer__link:hover {
		color: var(--bg);
	}

	.footer__newsletter-text {
		font-size: 0.875rem;
		color: rgba(237, 234, 229, 0.5);
		margin-bottom: 20px;
		margin-top: 8px;
		line-height: 1.7;
	}

	.footer__sub-ok {
		font-size: 0.85rem;
		color: rgba(237, 234, 229, 0.75);
		line-height: 1.6;
		padding: 14px 0;
	}

	.footer__sub-err {
		font-size: 0.78rem;
		color: #e8a09a;
		margin-top: 8px;
	}

	.footer__form {
		display: flex;
	}

	.footer__input {
		flex: 1;
		min-width: 0;
		padding: 12px 16px;
		background: rgba(237, 234, 229, 0.06);
		border: 1px solid rgba(237, 234, 229, 0.14);
		border-right: none;
		color: var(--bg);
		font-family: var(--body-font);
		font-size: 0.875rem;
		font-weight: 300;
		outline: none;
		transition: border-color 0.2s;
	}

	.footer__input:focus {
		border-color: rgba(237, 234, 229, 0.3);
	}

	.footer__input::placeholder {
		color: rgba(237, 234, 229, 0.3);
	}

	.footer__logos {
		padding: 36px 0;
		border-top: 1px solid rgba(237, 234, 229, 0.08);
		display: flex;
		align-items: center;
		gap: 40px;
		flex-wrap: wrap;
	}

	.footer__logos-label {
		font-size: 0.68rem;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: rgba(237, 234, 229, 0.25);
		white-space: nowrap;
		flex-shrink: 0;
	}

	.footer__logos-row {
		display: flex;
		align-items: center;
		gap: 36px;
		flex-wrap: wrap;
	}

	.footer__logos-img {
		height: 48px;
		width: auto;
		object-fit: contain;
		mix-blend-mode: screen;
		opacity: 0.72;
		transition: opacity 0.22s ease;
	}

	.footer__logos-img--sq {
		height: 64px;
	}

	.footer__logos-img:hover {
		opacity: 1;
	}

	.footer__bottom {
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 0.76rem;
		color: rgba(237, 234, 229, 0.3);
		letter-spacing: 0.04em;
	}

	.footer__social {
		display: flex;
		gap: 20px;
		align-items: center;
		margin-top: 22px;
	}

	.footer__social-link {
		font-family: var(--body-font);
		font-size: 0.95rem;
		font-weight: 400;
		letter-spacing: 0.08em;
		color: rgba(237, 234, 229, 0.65);
		transition: color 0.2s;
		text-decoration: underline;
		text-underline-offset: 3px;
		text-decoration-color: rgba(237, 234, 229, 0.25);
	}

	.footer__social-link:hover {
		color: rgba(237, 234, 229, 0.95);
		text-decoration-color: rgba(237, 234, 229, 0.6);
	}

	.footer__legal {
		display: flex;
		gap: 28px;
	}

	.footer__legal a {
		font-size: 0.76rem;
		color: rgba(237, 234, 229, 0.3);
		letter-spacing: 0.04em;
		transition: color 0.2s;
	}
	.footer__legal a:hover {
		color: rgba(237, 234, 229, 0.7);
	}

	/* ======= TABLET — tighten links before mobile menu kicks in ======= */
	@media (max-width: 1150px) {
		.nav__links {
			gap: 22px;
		}
		.nav__link {
			font-size: 0.68rem;
			letter-spacing: 0.08em;
		}
		.nav__logo-img {
			height: 48px;
		}
	}

	/* ======= MOBILE ======= */
	@media (max-width: 900px) {
		.nav__cta {
			display: none;
		}

		.nav__burger {
			display: flex;
		}

		.nav__links {
			position: fixed;
			top: var(--nav-h);
			left: 0;
			right: 0;
			background: var(--bg);
			flex-direction: column;
			align-items: center;
			gap: 28px;
			padding: 40px 24px;
			transform: translateY(-110%);
			opacity: 0;
			pointer-events: none;
			transition:
				transform 0.35s ease,
				opacity 0.35s ease;
			box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
			border-bottom: 1px solid var(--border);
		}

		.nav__links--open {
			transform: translateY(0);
			opacity: 1;
			pointer-events: all;
		}

		.footer__top {
			grid-template-columns: 1fr;
			gap: 40px;
		}

		.footer__logos {
			flex-direction: column;
			align-items: flex-start;
			gap: 20px;
		}

		.footer__logos-row {
			gap: 24px;
		}

		.footer__logos-img {
			height: 40px;
		}

		.footer__logos-img--sq {
			height: 52px;
		}

		.footer__bottom {
			flex-direction: column;
			gap: 14px;
			text-align: center;
		}
	}
</style>
