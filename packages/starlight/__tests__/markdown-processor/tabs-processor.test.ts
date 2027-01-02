import { expect, test } from 'vitest';
import { toHtml } from 'hast-util-to-html';
import { selectAll } from 'hast-util-select';
import { htmlToHast } from 'satteri';
import { processPanels, TabItemTagname } from '../../src/user-components/tabs-processor';

const TabItem = ({
	label,
	slot,
	icon,
	value,
}: {
	label: string;
	slot: string;
	icon?: string;
	value?: string;
}) => {
	const iconAttr = icon ? ` data-icon="${icon}"` : '';
	const valueAttr = value === undefined ? '' : ` data-value="${value}"`;
	return `<${TabItemTagname} data-label="${label}"${iconAttr}${valueAttr}>${slot}</${TabItemTagname}>`;
};

/** Get an array of HTML strings, one for each `<div role="tabpanel">` created by tabs-processor for each tab item. */
const extractTabPanels = (html: string) => {
	const tree = htmlToHast(html, { fragment: true });
	const tabPanels = selectAll('div[role="tabpanel"]', tree);
	return tabPanels.map((tabPanel) => toHtml(tabPanel));
};

test('empty component returns no html or panels', () => {
	const { panels, html } = processPanels('', 1);
	expect(html).toEqual('');
	expect(panels).toEqual([]);
});

test('non-tab-item content is passed unchanged', () => {
	const input = '<p>Random paragraph</p>';
	const { panels, html } = processPanels(input, 1);
	expect(html).toEqual(input);
	expect(panels).toEqual([]);
});

test('tab items are processed', () => {
	const label = 'Test';
	const slot = '<p>Random paragraph</p>';
	const input = TabItem({ label, slot });
	const { panels, html } = processPanels(input, 0);

	expect(html).toMatchInlineSnapshot(
		`"<div id="tab-panel-0-0" aria-labelledby="tab-0-0" role="tabpanel" tabindex="0"><p>Random paragraph</p></div>"`
	);
	expect(panels).toHaveLength(1);
	expect(panels?.[0]?.label).toBe(label);
	expect(panels?.[0]?.panelId).toMatchInlineSnapshot(`"tab-panel-0-0"`);
	expect(panels?.[0]?.tabId).toMatchInlineSnapshot(`"tab-0-0"`);
	expect(panels?.[0]?.icon).not.toBeDefined();
});

test('only first item is not hidden', () => {
	const labels = ['One', 'Two', 'Three'];
	const input = labels.map((label) => TabItem({ label, slot: `<div>${label}</div>` })).join('');
	const { panels, html } = processPanels(input, 1);

	expect(panels).toHaveLength(3);
	expect(html).toMatchInlineSnapshot(
		`"<div id="tab-panel-1-0" aria-labelledby="tab-1-0" role="tabpanel" tabindex="0"><div>One</div></div><div id="tab-panel-1-1" aria-labelledby="tab-1-1" role="tabpanel" tabindex="0" hidden><div>Two</div></div><div id="tab-panel-1-2" aria-labelledby="tab-1-2" role="tabpanel" tabindex="0" hidden><div>Three</div></div>"`
	);
	const tabPanels = extractTabPanels(html);
	expect(tabPanels).toMatchInlineSnapshot(`
		[
		  "<div id="tab-panel-1-0" aria-labelledby="tab-1-0" role="tabpanel" tabindex="0"><div>One</div></div>",
		  "<div id="tab-panel-1-1" aria-labelledby="tab-1-1" role="tabpanel" tabindex="0" hidden><div>Two</div></div>",
		  "<div id="tab-panel-1-2" aria-labelledby="tab-1-2" role="tabpanel" tabindex="0" hidden><div>Three</div></div>",
		]
	`);
	expect(tabPanels.map((tabPanel) => tabPanel.includes('hidden'))).toEqual([false, true, true]);
});

test('applies incrementing ID and aria-labelledby to each tab item', () => {
	const labels = ['One', 'Two', 'Three'];
	const input = labels.map((label) => TabItem({ label, slot: `<div>${label}</div>` })).join('');
	const { panels, html } = processPanels(input, 1);

	// IDs are incremented globally to ensure they are unique, so we need to extract from the panel data.
	const firstTabIdMatches = panels?.[0]?.tabId.match(/^tab-1-(\d)+$/);
	const firstTabId = parseInt(firstTabIdMatches![1]!, 10);

	extractTabPanels(html).forEach((tabPanel, index) => {
		expect(tabPanel).includes(`id="tab-panel-1-${firstTabId + index}"`);
		expect(tabPanel).includes(`aria-labelledby="tab-1-${firstTabId + index}"`);
	});
});

test('applies tabindex="0" to tab items without focusable content', () => {
	const input = [
		TabItem({ label: 'Focusable', slot: `<div><a href="/home/">Home</a></div>` }),
		TabItem({ label: 'Not Focusable', slot: `<div>Plain text</div>` }),
		TabItem({
			label: 'Focusable Nested',
			slot: `<div><p><span><input type="text"></span></p></div>`,
		}),
	].join('');
	const { html } = processPanels(input, 7);
	expect(html).toMatchInlineSnapshot(
		`"<div id="tab-panel-7-0" aria-labelledby="tab-7-0" role="tabpanel"><div><a href="/home/">Home</a></div></div><div id="tab-panel-7-1" aria-labelledby="tab-7-1" role="tabpanel" tabindex="0" hidden><div>Plain text</div></div><div id="tab-panel-7-2" aria-labelledby="tab-7-2" role="tabpanel" hidden><div><p><span><input type="text"></span></p></div></div>"`
	);
	const tabPanels = extractTabPanels(html);
	expect(tabPanels[0]).not.includes('tabindex="0"');
	expect(tabPanels[1]).includes('tabindex="0"');
	expect(tabPanels[2]).not.includes('tabindex="0"');
});

test('processes a tab item icon', () => {
	const icon = 'star';
	const input = TabItem({ label: 'Test', slot: '<p>Random paragraph</p>', icon });
	const { panels, html } = processPanels(input, 10);

	expect(html).toMatchInlineSnapshot(
		`"<div id="tab-panel-10-0" aria-labelledby="tab-10-0" role="tabpanel" tabindex="0"><p>Random paragraph</p></div>"`
	);
	expect(panels).toHaveLength(1);
	expect(panels?.[0]?.icon).toBe(icon);
});

test('trims the sync value or falls back to the trimmed label', () => {
	const input = [
		TabItem({ label: ' npm ', slot: 'npm command' }),
		TabItem({ label: 'Install with pnpm', value: ' pnpm ', slot: 'pnpm command' }),
	].join('');
	const { panels, html } = processPanels(input, 0);

	expect(panels).toMatchObject([
		{ label: ' npm ', syncValue: 'npm' },
		{ label: 'Install with pnpm', syncValue: 'pnpm' },
	]);
	expect(html).not.toContain('data-value');
});

test('omits empty and whitespace-only sync values', () => {
	const input = [
		TabItem({ label: ' ', slot: 'Blank label' }),
		TabItem({ label: 'One', value: '', slot: 'Empty value' }),
		TabItem({ label: 'Two', value: ' ', slot: 'Blank value' }),
	].join('');
	const { panels } = processPanels(input, 0);

	expect(panels.map((panel) => panel.syncValue)).toEqual([undefined, undefined, undefined]);
});
