import type { DocSearchProps } from '@docsearch/js';
import type { DocSearchClientOptions } from './index';
import { z } from 'astro/zod';

export type DocSearchIndex = Exclude<DocSearchClientOptions['indices'][number], string>;

// We explicitly use an interface here instead of a type alias to ensure that the declaration files
// use a local name for the type rather than copying it as this would fail due to its cyclic
// structure.
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface SearchParameters
	extends NonNullable<Exclude<DocSearchProps['indices'][number], string>['searchParameters']> {}

/** DocSearch configuration options. */
export const DocSearchConfigSchema = z
	.strictObject({
		// Required config without which DocSearch won’t work.
		appId: z.string(),
		apiKey: z.string(),
		indices: z
			.array(
				z.union([
					z.string(),
					z.strictObject({
						name: z.string(),
						searchParameters: z.custom<SearchParameters>().optional(),
					}),
				])
			)
			.min(1),
		// Optional DocSearch component config (only the serializable properties can be included here)
		maxResultsPerGroup: z.number().optional(),
		disableUserPersonalization: z.boolean().optional(),
		insights: z.boolean().optional(),
		askAi: z.string().optional(),
	})
	.or(
		z.strictObject({
			clientOptionsModule: z.string(),
		})
	);
