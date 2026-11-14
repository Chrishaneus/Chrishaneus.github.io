// Projects have no images, so each gets a generated cover: a gradient whose hue comes from its slug
// (stable across renders and deploys) with its initials on top.

/** A hue from 0 to 359 for the `.cover` gradient. */
export function coverHue(slug: string): number {
	let hash = 0;
	for (const character of slug) hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
	return hash % 360;
}

const SMALL_WORDS = new Set(['a', 'an', 'and', 'for', 'in', 'of', 'on', 'the', 'to', 'with']);

/** `Sorting Algorithm Visualizer` → `SA`; `Brainfuck to MIPS` → `BM`; `notes` → `N`. */
export function initials(title: string): string {
	return title
		.split(/[^\p{L}\p{N}]+/u)
		.filter((word) => word && !SMALL_WORDS.has(word.toLowerCase()))
		.slice(0, 2)
		.map((word) => word[0].toUpperCase())
		.join('');
}
