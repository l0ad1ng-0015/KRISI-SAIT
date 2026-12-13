export function coverStyle(ev) {
	if (ev.cover_image) {
		return `background-image: url('${ev.cover_image}'); background-size: cover; background-position: center;`;
	}
	return `background: ${ev.gradient};`;
}

export function pubCoverStyle(pub) {
	if (pub.cover_image) {
		return `background-image: url('${pub.cover_image}'); background-size: cover; background-position: center;`;
	}
	return `background: ${pub.cover_color};`;
}
