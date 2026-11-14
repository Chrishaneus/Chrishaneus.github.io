import { describe, expect, it } from 'vitest';
import { hostname, paragraphs } from './text.ts';

describe('paragraphs', () => {
	it('splits on blank lines, even ones with spaces', () => {
		expect(paragraphs('One\nstill one\n\nTwo\n   \nThree\n')).toEqual([
			'One\nstill one',
			'Two',
			'Three'
		]);
	});

	it('returns nothing for empty text', () => {
		expect(paragraphs('  \n\n ')).toEqual([]);
	});
});

describe('hostname', () => {
	it('drops the scheme, path and www', () => {
		expect(hostname('https://www.github.com/me/project')).toBe('github.com');
		expect(hostname('https://demo.example.com')).toBe('demo.example.com');
	});

	it('returns non-urls unchanged', () => {
		expect(hostname('not a url')).toBe('not a url');
	});
});
