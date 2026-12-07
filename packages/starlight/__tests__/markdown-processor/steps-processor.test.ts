import { expect, test } from 'vitest';
import { processSteps } from '../../src/user-components/steps-processor';

test('empty component throws an error', () => {
	expect(() => processSteps('')).toThrowErrorMatchingInlineSnapshot(
		`
		"[AstroUserError]:
			The \`<Steps>\` component expects its content to be a single ordered list (\`<ol>\`) but found no child elements.
		Hint:
			To learn more about the \`<Steps>\` component, see https://starlight.astro.build/components/steps/"
	`
	);
});

test('component with non-element content throws an error', () => {
	expect(() => processSteps('<!-- comment -->Text node')).toThrowErrorMatchingInlineSnapshot(
		`
		"[AstroUserError]:
			The \`<Steps>\` component expects its content to be a single ordered list (\`<ol>\`) but found no child elements.
		Hint:
			To learn more about the \`<Steps>\` component, see https://starlight.astro.build/components/steps/"
	`
	);
});

test('component with non-`<ol>` content throws an error', () => {
	expect(() => processSteps('<p>A paragraph is not an ordered list</p>'))
		.toThrowErrorMatchingInlineSnapshot(`
			"[AstroUserError]:
				The \`<Steps>\` component expects its content to be a single ordered list (\`<ol>\`) but found the following element: \`<p>\`.
			Hint:
				To learn more about the \`<Steps>\` component, see https://starlight.astro.build/components/steps/
				
				Full HTML passed to \`<Steps>\`:
				
				<p>A paragraph is not an ordered list</p>
				"
		`);
});

test('component with multiple children throws an error', () => {
	expect(() =>
		processSteps(
			'<ol><li>List item</li></ol><p>I intended this to be part of the same list item</p><ol><li>Other list item</li></ol>'
		)
	).toThrowErrorMatchingInlineSnapshot(`
		"[AstroUserError]:
			The \`<Steps>\` component expects its content to be a single ordered list (\`<ol>\`) but found multiple child elements: \`<ol>\`, \`<p>\`, \`<ol>\`.
		Hint:
			To learn more about the \`<Steps>\` component, see https://starlight.astro.build/components/steps/
			
			Full HTML passed to \`<Steps>\`:
			
			<ol>
			  <li>List item</li>
			</ol>
			<p>I intended this to be part of the same list item</p>
			<ol>
			  <li>Other list item</li>
			</ol>
			"
	`);
});

// This tests a workaround added for https://github.com/withastro/astro/issues/15627
// See steps-processor.ts for more details.
test('component with top-level script child is processed successfully', () => {
	const { html } = processSteps(
		'<script type="module" src="/test-script.js"></script><ol><li>List item</li></ol>'
	);
	expect(html).toMatchInlineSnapshot(
		`"<script type="module" src="/test-script.js"></script><ol role="list" class="sl-steps"><li>List item</li></ol>"`
	);
});

test('applies `role="list"` to child list', () => {
	const { html } = processSteps('<ol><li>Step one</li></ol>');
	expect(html).toMatchInlineSnapshot(`"<ol role="list" class="sl-steps"><li>Step one</li></ol>"`);
});

test('does not interfere with other attributes on the child list', () => {
	const { html } = processSteps('<ol start="5"><li>Step one</li></ol>');
	expect(html).toMatchInlineSnapshot(
		`"<ol start="5" role="list" class="sl-steps" style="--sl-steps-start: 4"><li>Step one</li></ol>"`
	);
});

test('applies `class="sl-list"` to child list', () => {
	const { html } = processSteps('<ol><li>Step one</li></ol>');
	expect(html).toContain('class="sl-steps"');
});

test('applies class name and preserves existing classes on a child list', () => {
	const testClass = 'test class-concat';
	const { html } = processSteps(`<ol class="${testClass}"><li>Step one</li></ol>`);
	expect(html).toContain(`class="${testClass} sl-steps"`);
	expect(html).toMatchInlineSnapshot(
		`"<ol class="test class-concat sl-steps" role="list"><li>Step one</li></ol>"`
	);
});

test('applies custom property if start attribute is used', () => {
	const start = 10;
	const { html } = processSteps(`<ol start="${start}"><li>Step one</li></ol>`);
	expect(html).toContain(`style="--sl-steps-start: ${start - 1}"`);
});

test('custom property for start count does not interfere with custom styles', () => {
	const { html } = processSteps(`<ol start="20" style="color: red"><li>Step one</li></ol>`);
	expect(html).toMatchInlineSnapshot(
		`"<ol start="20" style="--sl-steps-start: 19;color: red" role="list" class="sl-steps"><li>Step one</li></ol>"`
	);
});

test('preserves `<template>` content in steps', () => {
	const { html } = processSteps(
		'<ol><li><div><template shadowrootmode="open"><slot></slot></template><p>Step</p></div></li></ol>'
	);
	expect(html).toContain('<template shadowrootmode="open"><slot></slot></template>');
});
