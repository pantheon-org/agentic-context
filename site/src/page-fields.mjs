// The front matter fields that DocHeader.astro shows in the box of tool details. Starlight drops a field that is not declared.
import { z } from "astro/zod";

export const pageFields = z.object({
	tool: z
		.object({
			name: z.string(),
			repo: z.string(),
			version: z.string().optional(),
			language: z.string().optional(),
			license: z.string().optional(),
		})
		.optional(),
	reviewed: z.boolean().optional(),
	source_reviewed: z.boolean().optional(),
	date: z.coerce.date().optional(),
	updated: z.coerce.date().nullable().optional(),
});
