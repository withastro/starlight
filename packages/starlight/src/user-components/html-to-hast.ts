import type { Element, Root } from 'hast';
import { htmlToHast } from 'satteri';
import { visit } from 'unist-util-visit';

/**
 * Parse an HTML fragment into a HAST tree.
 *
 * `satteri` stores the children of a `<template>` element in `children`, but HAST (and
 * `hast-util-to-html`) expects them in a separate `content` root. Without moving them, the
 * template content, e.g. a declarative shadow DOM, is dropped when the tree is serialized back to
 * HTML.
 * @param html The HTML fragment to parse.
 */
export function htmlFragmentToHast(html: string): Root {
	const tree = htmlToHast(html, { fragment: true }) as Root;
	moveTemplateChildrenToContent(tree);
	return tree;
}

function moveTemplateChildrenToContent(tree: Root) {
	visit(tree, 'element', (node: Element) => {
		if (node.tagName !== 'template' || node.content) return;
		node.content = { type: 'root', children: node.children };
		node.children = [];
		moveTemplateChildrenToContent(node.content);
	});
}
