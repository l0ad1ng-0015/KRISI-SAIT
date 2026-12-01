<script>
	import { enhance } from '$app/forms';

	let { data, form } = $props();

	let editing = $state(null); // null = list, {} = new, {id,...} = edit existing
	let confirmDelete = $state(null);
	let removeCoverImage = $state(false);
	let newImagePreview = $state(null);

	function onImageChange(e) {
		const file = e.target.files?.[0];
		newImagePreview = file ? URL.createObjectURL(file) : null;
	}

	const DEFAULT_DESCRIPTION = `„След близо 20 години практика като психотерапевт и водещ на обучения, отварям вратите към знание, което до този момент е било достъпно само за курсистите в нашите обучение.
Уебинарите са посветени на теми, които присъстват в живота на всеки от нас - емоции, взаимоотношения, вътрешни конфликти, избори и повтарящи се житейски ситуации. Във всяка среща разглеждаме конкретна тема. Изследваме и отваряме психо-емоционалните динамики, свързани с нея, за да разберем по-дълбоко какво стои зад онова, което чувстваме, мислим и преживяваме.
Знание, което ни помага да виждаме по-ясно себе си, да разпознаваме собствените си вътрешни процеси и да живеем с повече свобода, автентичност и вътрешен мир.
Уебинарите започват с лекторска част, след която следва сесия с въпроси и отговори и практична част, която дава възможност за разглеждане на персонална динамика в реално време на един или повече участници.
Те са идеални за всеки, който има любопитство и желание да развие по-задълбочено разбиране за човешкия вътрешен свят, себепознанието и пътя към вътрешна свобода и автентичност.
Понякога една нова перспектива е достатъчна, за да промени начина, по който преживяваме цял аспект от живота си.`;

	const DEFAULT_REGISTRATION_NOTE =
		'Бутонът за регистрация ще Ви отведе към форма, която съдържа цялата необходима информация за участие в предстоящото събитие. Регистрацията затваря пет часа преди началото на уебинара.';

	function startNew() {
		removeCoverImage = false;
		newImagePreview = null;
		editing = {
			id: '',
			num: '',
			type: 'Онлайн',
			title: '',
			date: '',
			event_date: '',
			form_url: '',
			cover_image: '',
			gradient: 'linear-gradient(150deg,#d4bfc3 0%,#9e7a84 100%)',
			paras: '',
			details: '',
			topic: '',
			topic_paras: '',
			description_paras: DEFAULT_DESCRIPTION,
			registration_note: DEFAULT_REGISTRATION_NOTE,
			is_active: true,
			sort_order: 0
		};
	}

	function startEdit(ev) {
		removeCoverImage = false;
		newImagePreview = null;
		editing = {
			...ev,
			paras: (ev.paras ?? []).join('\n'),
			details: (ev.details ?? []).join('\n'),
			topic_paras: (ev.topic_paras ?? []).join('\n'),
			description_paras: (ev.description_paras ?? []).join('\n')
		};
	}

	function cancel() {
		editing = null;
	}
</script>

<svelte:head><title>Събития — Admin</title></svelte:head>

<div class="page-head">
	<div>
		<h1>Събития</h1>
		<p class="subtitle">{data.events.length} записа в базата</p>
	</div>
	{#if !editing}
		<button class="btn-add" onclick={startNew}>+ Ново събитие</button>
	{/if}
</div>

{#if form?.error}
	<div class="alert-error">{form.error}</div>
{/if}

{#if editing}
	<!-- FORM -->
	<div class="card">
		<h2 class="card-title">{editing.id ? 'Редактирай събитие' : 'Ново събитие'}</h2>

		<form
			method="POST"
			action="?/save"
			enctype="multipart/form-data"
			use:enhance={() => { return ({ update }) => { update(); editing = null; }; }}
		>
			{#if editing.id}
				<input type="hidden" name="id" value={editing.id} />
			{/if}
			<input type="hidden" name="existing_cover_image" value={removeCoverImage ? '' : (editing.cover_image || '')} />

			<div class="form-row">
				<label class="field">
					<span>Номер <small>(напр. 01)</small></span>
					<input type="text" name="num" value={editing.num} placeholder="01" />
				</label>
				<label class="field">
					<span>Тип</span>
					<input type="text" name="type" value={editing.type} placeholder="Семинар · 3 дни" />
				</label>
				<label class="field field--sm">
					<span>Поредност</span>
					<input type="number" name="sort_order" value={editing.sort_order} min="0" />
				</label>
			</div>

			<label class="field">
				<span>Заглавие</span>
				<input type="text" name="title" value={editing.title} required placeholder="Заглавие на събитието" />
			</label>

			<div class="form-row">
				<label class="field">
					<span>Дата / Място <small>(текст за показване)</small></span>
					<input type="text" name="date" value={editing.date} placeholder="15–17 ноември 2025 · София" />
				</label>
				<label class="field">
					<span>Истинска дата <small>(за подреждане предстоящи/минали)</small></span>
					<input type="date" name="event_date" value={editing.event_date} />
				</label>
			</div>

			<label class="field">
				<span>Google Form URL за регистрация</span>
				<input type="url" name="form_url" value={editing.form_url} placeholder="https://forms.gle/..." />
			</label>

			<label class="field">
				<span>Снимка на корицата <small>(по избор)</small></span>
				<input type="file" accept="image/*" name="cover_image_file" onchange={onImageChange} />
			</label>

			{#if newImagePreview}
				<div class="image-preview">
					<img src={newImagePreview} alt="Нова корица" />
					<span class="image-preview__label">Нова снимка (ще се качи при запазване)</span>
				</div>
			{:else if editing.cover_image && !removeCoverImage}
				<div class="image-preview">
					<img src={editing.cover_image} alt="Текуща корица" />
					<label class="image-preview__remove">
						<input type="checkbox" bind:checked={removeCoverImage} />
						<span>Премахни снимката</span>
					</label>
				</div>
			{/if}

			<label class="field">
				<span>CSS градиент <small>(фон, ако няма качена снимка)</small></span>
				<input type="text" name="gradient" value={editing.gradient} placeholder="linear-gradient(...)" />
			</label>

			<label class="field">
				<span>Детайли / точки <small>(чипове, всяка на нов ред — напр. "90 минути", "Zoom")</small></span>
				<textarea name="details" rows="2" placeholder="90 минути&#10;Zoom">{editing.details}</textarea>
			</label>

			<hr class="section-divider" />
			<p class="section-label">ТЕМА</p>

			<label class="field">
				<span>Въпрос / заглавие на темата</span>
				<input
					type="text"
					name="topic"
					value={editing.topic}
					placeholder={'„Какво разкриват предизвикателните отношения с ... за тяхната връзка?"'}
				/>
			</label>

			<label class="field">
				<span>Параграфи под темата <small>(всеки на нов ред)</small></span>
				<textarea name="topic_paras" rows="4" placeholder="Ред 1&#10;Ред 2">{editing.topic_paras}</textarea>
			</label>

			<hr class="section-divider" />
			<p class="section-label">ОПИСАНИЕ</p>

			<label class="field">
				<span>Описание <small>(всеки абзац на нов ред — обикновено е едно и също за всички уебинари)</small></span>
				<textarea name="description_paras" rows="8">{editing.description_paras}</textarea>
			</label>

			<hr class="section-divider" />
			<p class="section-label">РЕГИСТРАЦИЯ</p>

			<label class="field">
				<span>Бележка за регистрация</span>
				<textarea name="registration_note" rows="2">{editing.registration_note}</textarea>
			</label>

			<hr class="section-divider" />
			<p class="section-label">ПО ИЗБОР <small>(за по-стари/прости събития без Тема/Описание)</small></p>

			<label class="field">
				<span>Прости параграфи <small>(всеки на нов ред — показват се само ако няма Тема/Описание)</small></span>
				<textarea name="paras" rows="3" placeholder="Ред 1&#10;Ред 2">{editing.paras}</textarea>
			</label>

			<label class="field field--check">
				<input type="checkbox" name="is_active" checked={editing.is_active} />
				<span>Активно (видимо на сайта)</span>
			</label>

			<div class="form-actions">
				<button type="submit" class="btn-save">Запази</button>
				<button type="button" class="btn-cancel" onclick={cancel}>Откажи</button>
			</div>
		</form>
	</div>
{:else}
	<!-- LIST -->
	{#if data.events.length === 0}
		<div class="empty">Няма добавени събития. Създай първото!</div>
	{:else}
		<div class="event-list">
			{#each data.events as ev}
				<div class="event-row" class:inactive={!ev.is_active}>
					<div
						class="event-swatch"
						style={ev.cover_image
							? `background-image: url('${ev.cover_image}'); background-size: cover; background-position: center;`
							: `background: ${ev.gradient};`}
					></div>
					<div class="event-info">
						<span class="event-num">{ev.num ?? ''}</span>
						<strong>{ev.title}</strong>
						{#if ev.date}<small>{ev.date}</small>{/if}
						{#if ev.event_date}
							<small class="event-when" class:event-when--past={new Date(ev.event_date) < new Date(new Date().toDateString())}>
								{new Date(ev.event_date) < new Date(new Date().toDateString()) ? 'Минало' : 'Предстоящо'} · {ev.event_date}
							</small>
						{/if}
					</div>
					<div class="event-badges">
						{#if !ev.is_active}<span class="badge badge--off">Скрито</span>{/if}
						{#if ev.type}<span class="badge">{ev.type}</span>{/if}
					</div>
					<div class="event-actions">
						<button class="btn-edit" onclick={() => startEdit(ev)}>Редактирай</button>

						{#if confirmDelete === ev.id}
							<form method="POST" action="?/delete" use:enhance>
								<input type="hidden" name="id" value={ev.id} />
								<button type="submit" class="btn-del-confirm">Изтрий!</button>
							</form>
							<button class="btn-cancel-sm" onclick={() => (confirmDelete = null)}>Не</button>
						{:else}
							<button class="btn-del" onclick={() => (confirmDelete = ev.id)}>Изтрий</button>
						{/if}
					</div>
				</div>
			{/each}
		</div>
	{/if}
{/if}

<style>
	.page-head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		margin-bottom: 32px;
		gap: 16px;
	}
	h1 {
		font-family: var(--heading-font);
		font-size: 2rem;
		font-weight: 400;
		color: #2a2524;
	}
	.subtitle {
		font-size: 0.8rem;
		color: #8a7f7c;
		margin-top: 4px;
	}
	.btn-add {
		padding: 10px 22px;
		background: #4d2727;
		color: #fff;
		border: none;
		border-radius: 8px;
		font-size: 0.8rem;
		cursor: pointer;
		white-space: nowrap;
		transition: background 0.2s;
	}
	.btn-add:hover { background: #3d1f1f; }

	.alert-error {
		background: #fce8e8;
		color: #a33;
		border-radius: 8px;
		padding: 12px 18px;
		margin-bottom: 20px;
		font-size: 0.88rem;
	}

	/* FORM CARD */
	.card {
		background: #faf7f3;
		border: 1px solid rgba(77,39,39,0.13);
		border-radius: 14px;
		padding: 36px 40px;
		max-width: 720px;
	}
	.card-title {
		font-family: var(--heading-font);
		font-size: 1.4rem;
		font-weight: 400;
		margin-bottom: 28px;
		color: #2a2524;
	}
	.form-row {
		display: flex;
		gap: 16px;
	}
	.form-row .field { flex: 1; }
	.field--sm { flex: 0 0 90px !important; }
	.field {
		display: flex;
		flex-direction: column;
		gap: 7px;
		margin-bottom: 18px;
	}
	.field span {
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: #8a7f7c;
	}
	.field input,
	.field textarea {
		padding: 10px 14px;
		border: 1px solid rgba(77,39,39,0.18);
		border-radius: 8px;
		background: #fff;
		font-size: 0.92rem;
		color: #2a2524;
		font-family: var(--body-font);
		outline: none;
		transition: border-color 0.2s;
		resize: vertical;
	}
	.field input:focus,
	.field textarea:focus { border-color: #4d2727; }
	.field--check {
		flex-direction: row;
		align-items: center;
		gap: 10px;
	}
	.field--check input { width: auto; }
	.field--check span {
		text-transform: none;
		letter-spacing: 0;
		font-size: 0.88rem;
		color: #2a2524;
	}
	.image-preview {
		display: flex;
		align-items: center;
		gap: 16px;
		margin-bottom: 18px;
		padding: 12px;
		background: #fff;
		border: 1px solid rgba(77,39,39,0.15);
		border-radius: 10px;
	}
	.image-preview img {
		width: 90px;
		height: 68px;
		object-fit: cover;
		border-radius: 6px;
		flex-shrink: 0;
	}
	.image-preview__label {
		font-size: 0.82rem;
		color: #4d7c5f;
	}
	.image-preview__remove {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 0.82rem;
		color: #a33;
		cursor: pointer;
	}
	.image-preview__remove input { width: auto; }
	.section-divider {
		border: none;
		border-top: 1px solid rgba(77,39,39,0.14);
		margin: 24px 0 16px;
	}
	.section-label {
		font-size: 0.72rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: #4d2727;
		font-weight: 600;
		margin-bottom: 14px;
	}
	.section-label small {
		text-transform: none;
		letter-spacing: 0;
		font-weight: 400;
		color: #8a7f7c;
	}
	.form-actions {
		display: flex;
		gap: 12px;
		margin-top: 8px;
	}
	.btn-save {
		padding: 11px 28px;
		background: #4d2727;
		color: #fff;
		border: none;
		border-radius: 8px;
		font-size: 0.82rem;
		cursor: pointer;
		transition: background 0.2s;
	}
	.btn-save:hover { background: #3d1f1f; }
	.btn-cancel {
		padding: 11px 20px;
		background: none;
		border: 1px solid rgba(77,39,39,0.2);
		border-radius: 8px;
		font-size: 0.82rem;
		cursor: pointer;
		color: #8a7f7c;
		transition: all 0.2s;
	}
	.btn-cancel:hover { border-color: #4d2727; color: #4d2727; }

	/* LIST */
	.empty {
		background: #faf7f3;
		border: 1px dashed rgba(77,39,39,0.2);
		border-radius: 12px;
		padding: 48px;
		text-align: center;
		color: #8a7f7c;
		font-size: 0.92rem;
	}
	.event-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.event-row {
		display: flex;
		align-items: center;
		gap: 16px;
		background: #faf7f3;
		border: 1px solid rgba(77,39,39,0.11);
		border-radius: 10px;
		padding: 14px 18px;
		transition: box-shadow 0.2s;
	}
	.event-row:hover { box-shadow: 0 2px 14px rgba(77,39,39,0.07); }
	.event-row.inactive { opacity: 0.55; }
	.event-swatch {
		width: 36px;
		height: 36px;
		border-radius: 8px;
		flex-shrink: 0;
	}
	.event-info {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 2px;
		min-width: 0;
	}
	.event-num {
		font-size: 0.68rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: #8a7f7c;
	}
	.event-info strong {
		font-size: 0.95rem;
		color: #2a2524;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.event-info small {
		font-size: 0.78rem;
		color: #8a7f7c;
	}
	.event-when {
		color: #4d7c5f !important;
	}
	.event-when--past {
		color: #a39a96 !important;
	}
	.event-badges {
		display: flex;
		gap: 8px;
	}
	.badge {
		font-size: 0.65rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		padding: 4px 10px;
		border: 1px solid rgba(77,39,39,0.18);
		border-radius: 100px;
		color: #8a7f7c;
		white-space: nowrap;
	}
	.badge--off {
		border-color: #e8c5c5;
		color: #a33;
		background: #fdf0f0;
	}
	.event-actions {
		display: flex;
		gap: 8px;
		flex-shrink: 0;
	}
	.btn-edit {
		padding: 7px 16px;
		background: none;
		border: 1px solid rgba(77,39,39,0.2);
		border-radius: 7px;
		font-size: 0.75rem;
		cursor: pointer;
		color: #4d2727;
		transition: all 0.2s;
	}
	.btn-edit:hover { background: #4d2727; color: #fff; }
	.btn-del {
		padding: 7px 14px;
		background: none;
		border: 1px solid rgba(180,40,40,0.2);
		border-radius: 7px;
		font-size: 0.75rem;
		cursor: pointer;
		color: #a33;
		transition: all 0.2s;
	}
	.btn-del:hover { background: #fce8e8; }
	.btn-del-confirm {
		padding: 7px 14px;
		background: #a33;
		color: #fff;
		border: none;
		border-radius: 7px;
		font-size: 0.75rem;
		cursor: pointer;
	}
	.btn-cancel-sm {
		padding: 7px 12px;
		background: none;
		border: 1px solid rgba(77,39,39,0.15);
		border-radius: 7px;
		font-size: 0.75rem;
		cursor: pointer;
		color: #8a7f7c;
	}
</style>
