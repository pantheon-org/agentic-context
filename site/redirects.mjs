// The addresses the site had before the scaffold built it, each sent to the page's new address. The list is closed: a new page needs no entry.
const base = "/agentic-context";

const tools = [
	"choihyunsus-n2-arachne",
	"colbymchenry-codegraph",
	"context-mode",
	"danjdewhurst-git-semantic-bun",
	"deusdata-codebase-memory-mcp",
	"giancarloerra-socraticode",
	"glitterkill-sdl-mcp",
	"graphify",
	"jgravelle-jcodemunch-mcp",
	"jgravelle-jdocmunch-mcp",
	"juliusbrussee-caveman",
	"lum1104-understand-anything",
	"oraios-serena",
	"rtk",
	"ryandonofrio3-osgrep",
	"tirth8205-code-review-graph",
	"tobi-qmd",
];

export const redirects = {
	"/synthesis/": `${base}/analysis/`,
	"/triage-log/": `${base}/reviewed/`,
	...Object.fromEntries(
		tools.flatMap((name) => [
			[`/analysis/${name}/`, `${base}/analysis/analysis-${name}/`],
			[`/benchmarks/${name}/`, `${base}/benchmarks/sources/${name}-repro/`],
		]),
	),
};
