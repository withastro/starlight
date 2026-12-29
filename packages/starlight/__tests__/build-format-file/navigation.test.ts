import { describe, expect, test, vi } from 'vitest';
import { getPrevNextLinks, getSidebar } from '../../src/utils/navigation';

vi.mock('astro:content', async () =>
	(await import('../test-utils')).mockedAstroContent({
		docs: [
			['index.mdx', { title: 'Home Page' }],
			['environmental-impact.md', { title: 'Eco-friendly docs' }],
			['reference/configuration.mdx', { title: 'Config Reference' }],
			['reference/frontmatter.md', { title: 'Frontmatter Reference' }],
			['api/v1/users.md', { title: 'Users API' }],
			['guides/project-structure.mdx', { title: 'Project Structure' }],
		],
	})
);

describe('getSidebar with build.format = "file"', () => {
	test('returns an array of sidebar entries with its file extension', () => {
		expect(getSidebar('/index.html', undefined)).toMatchInlineSnapshot(`
			[
			  {
			    "attrs": {},
			    "badge": undefined,
			    "href": "/index.html",
			    "isCurrent": true,
			    "label": "Home",
			    "type": "link",
			  },
			  {
			    "badge": undefined,
			    "collapsed": false,
			    "entries": [
			      {
			        "attrs": {},
			        "badge": {
			          "text": "New",
			          "variant": "success",
			        },
			        "href": "/intro.html",
			        "isCurrent": false,
			        "label": "Introduction",
			        "type": "link",
			      },
			      {
			        "attrs": {},
			        "badge": {
			          "text": "Deprecated",
			          "variant": "default",
			        },
			        "href": "/next-steps.html",
			        "isCurrent": false,
			        "label": "Next Steps",
			        "type": "link",
			      },
			      {
			        "attrs": {
			          "class": "showcase-link",
			          "target": "_blank",
			        },
			        "badge": undefined,
			        "href": "/showcase.html",
			        "isCurrent": false,
			        "label": "Showcase",
			        "type": "link",
			      },
			      {
			        "attrs": {},
			        "badge": undefined,
			        "href": "https://astro.build/",
			        "isCurrent": false,
			        "label": "Astro",
			        "type": "link",
			      },
			      {
			        "attrs": {},
			        "badge": undefined,
			        "href": "/llms.txt",
			        "isCurrent": false,
			        "label": "llms.txt",
			        "type": "link",
			      },
			    ],
			    "label": "Start Here",
			    "type": "group",
			  },
			  {
			    "badge": {
			      "text": "Experimental",
			      "variant": "default",
			    },
			    "collapsed": false,
			    "entries": [
			      {
			        "attrs": {},
			        "autogenerate": {
			          "directory": "reference",
			        },
			        "badge": undefined,
			        "href": "/reference/configuration.html",
			        "isCurrent": false,
			        "label": "Config Reference",
			        "type": "link",
			      },
			      {
			        "attrs": {},
			        "autogenerate": {
			          "directory": "reference",
			        },
			        "badge": undefined,
			        "href": "/reference/frontmatter.html",
			        "isCurrent": false,
			        "label": "Frontmatter Reference",
			        "type": "link",
			      },
			    ],
			    "label": "Reference",
			    "type": "group",
			  },
			  {
			    "badge": undefined,
			    "collapsed": false,
			    "entries": [
			      {
			        "attrs": {},
			        "autogenerate": {
			          "directory": "api/v1",
			        },
			        "badge": undefined,
			        "href": "/api/v1/users.html",
			        "isCurrent": false,
			        "label": "Users API",
			        "type": "link",
			      },
			    ],
			    "label": "API v1",
			    "type": "group",
			  },
			]
		`);
	});

	test('does not add a file extension to links to files in pagination', () => {
		const sidebar = getSidebar('/reference/configuration.html', undefined);
		expect(getPrevNextLinks(sidebar, true, {}).prev?.href).toBe('/llms.txt');
	});
});
