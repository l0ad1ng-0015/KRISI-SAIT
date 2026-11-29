export function coverStyle(ev) {
	if (ev.cover_image) {
		return `background-image: url('${ev.cover_image}'); background-size: cover; background-position: center;`;
	}
	return `background: ${ev.gradient};`;
}
