import { describe, expect, it } from 'vitest';
import { nextTheme, parseTheme } from './theme.ts';

describe('parseTheme', () => {
	it('accepts the known themes', () => {
		expect(parseTheme('dark')).toBe('dark');
		expect(parseTheme('light')).toBe('light');
	});

	it.each([undefined, null, '', 'blue', 'DARK'])('falls back to system for %j', (value) => {
		expect(parseTheme(value)).toBe('system');
	});
});

describe('nextTheme', () => {
	it('cycles system → light → dark → system', () => {
		expect(nextTheme('system')).toBe('light');
		expect(nextTheme('light')).toBe('dark');
		expect(nextTheme('dark')).toBe('system');
	});
});
