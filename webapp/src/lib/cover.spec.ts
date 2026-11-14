import { describe, expect, it } from 'vitest';
import { coverHue, initials } from './cover.ts';

describe('coverHue', () => {
	it('is stable for a slug and within 0–359', () => {
		expect(coverHue('trail-map')).toBe(coverHue('trail-map'));
		for (const slug of ['a', 'trail-map', 'clinic-scheduler', 'x'.repeat(80)]) {
			expect(coverHue(slug)).toBeGreaterThanOrEqual(0);
			expect(coverHue(slug)).toBeLessThan(360);
		}
	});

	it('differs between slugs', () => {
		expect(coverHue('trail-map')).not.toBe(coverHue('clinic-scheduler'));
	});
});

describe('initials', () => {
	it('takes the first letters of the first two words', () => {
		expect(initials('Sorting Algorithm Visualizer')).toBe('SA');
		expect(initials('notes')).toBe('N');
		expect(initials('FHIR: REST layer')).toBe('FR');
		expect(initials('Élan vital')).toBe('ÉV');
		expect(initials('Brainfuck to MIPS Compiler')).toBe('BM');
		expect(initials('The Expression Evaluator in Rust')).toBe('EE');
	});

	it('returns nothing for a title without letters', () => {
		expect(initials(' — ')).toBe('');
	});
});
