import { describe, expect, test } from 'vitest';
import { isAbsoluteUrl } from '../../src/utils/url';

describe('isAbsoluteUrl', () => {
	test.each([
		'https://example.com/favicon.svg',
		'HTTPS://example.com/favicon.svg',
		'Http://example.com/favicon.svg',
		'//cdn.example.com/favicon.svg',
	])('returns true for %s', (link) => {
		expect(isAbsoluteUrl(link)).toBe(true);
	});

	test.each(['/favicon.svg', 'favicon.svg', 'mailto:hello@example.com'])(
		'returns false for %s',
		(link) => {
			expect(isAbsoluteUrl(link)).toBe(false);
		}
	);
});
