import type { ImageMetadata } from 'astro';
import pollkadot from '../assets/projects/pollkadot.webp';
import createDisplayWorks from '../assets/projects/create-display-works.webp';
import pocketdex from '../assets/projects/pocketdex.webp';
import nestedPoliticalMap from '../assets/projects/nested-political-map.webp';
import fishOutOfWater from '../assets/projects/fish-out-of-water.webp';
import acmcStudiosWebsite from '../assets/projects/acmc-studios-website.webp';
import fixMyWishlist from '../assets/projects/fix-my-wishlist.webp';

export interface ProjectStat {
	label: string;
	value: string;
}

export interface Project {
	slug: string;
	name: string;
	description: string;
	/** Where the project runs, if it has a public address. */
	site?: {
		url: string;
		/** The address as people read it, without the protocol. */
		host: string;
	};
	/** Public GitHub repository as "owner/name". Leave out for private repositories. */
	repo?: string;
	/** Custom label/value metadata shown at the foot of the patch when there is no public `repo`. */
	stats?: ProjectStat[];
	/**
	 * How prominent the project is on the page: 1 is the top tier, then 2, 3 and so on. Lower numbers
	 * come first and get the wider patch when they share a row with a higher number. Projects in the
	 * same tier keep their order in this file. See `layOutQuilt` in `src/lib/quilt.ts`.
	 */
	priority: number;
	image: ImageMetadata;
	alt: string;
	/** OKLCH hue for designs that give each project its own color. */
	hue: number;
}

export const projects: Project[] = [
	{
		slug: 'acmc-studios-website',
		name: 'ACMC Studios Website',
		description:
			'A website for an Etsy shop of 3D-printed tool holders, architecture models and more, rebuilt from the shop whenever a listing changes.',
		stats: [
			{ label: 'Source', value: 'Private' },
			{ label: 'Status', value: 'In development' },
			{ label: 'Language', value: 'Astro' },
		],
		priority: 1,
		image: acmcStudiosWebsite,
		alt: 'A shop homepage with a slider of collections, led by Ryobi battery holders, above a row of featured 3D-printed products.',
		hue: 115,
	},
	{
		slug: 'create-display-works',
		name: 'Create: Display Works',
		description:
			'A Minecraft mod that adds flip-dot displays to Create factories, with more kinds of display on the way.',
		repo: 'zmm2025/Create-Display-Works',
		priority: 1,
		image: createDisplayWorks,
		alt: 'A wall-sized flip-dot display in Minecraft showing a gear logo, driven by a cogwheel.',
		hue: 90,
	},
	{
		slug: 'fix-my-wishlist',
		name: 'Fix My Wishlist',
		description:
			'Put your Steam wishlist in order with quick head-to-head picks, and see which games should move up or down.',
		stats: [
			{ label: 'Source', value: 'Private' },
			{ label: 'Status', value: 'In development' },
			{ label: 'Language', value: 'TypeScript' },
		],
		priority: 1,
		image: fixMyWishlist,
		alt: 'Two Steam game cards side by side, Hades II and Subnautica 2, under the prompt "Which game do you want more?" and a progress bar.',
		hue: 205,
	},
	{
		slug: 'pocketdex',
		name: 'PocketDex',
		description: 'Track your Pokémon TCG Pocket cards and see how close each set is to complete.',
		site: { url: 'https://pocketdex.zain.build', host: 'pocketdex.zain.build' },
		repo: 'zmm2025/pocketdex',
		priority: 2,
		image: pocketdex,
		alt: 'A grid of Pokémon trading cards, each with a count of how many are owned.',
		hue: 290,
	},
	{
		slug: 'pollkadot',
		name: 'Pollkadot',
		description:
			'US election results where every county is sized by its people instead of its land.',
		site: { url: 'https://pollkadot.zain.build', host: 'pollkadot.zain.build' },
		repo: 'zmm2025/Pollkadot',
		priority: 2,
		image: pollkadot,
		alt: 'A map of the 2024 presidential election drawn as circles, one per county, sized by population.',
		hue: 350,
	},
	{
		slug: 'nested-political-map',
		name: 'Nested Political Map',
		description:
			'One picture of the US that reads as states from far away, counties up close and towns closer still.',
		site: {
			url: 'https://zmm2025.github.io/nested-political-map/',
			host: 'zmm2025.github.io/nested-political-map',
		},
		repo: 'zmm2025/nested-political-map',
		priority: 3,
		image: nestedPoliticalMap,
		alt: 'A map of the United States where each state is a patchwork of similar colors.',
		hue: 155,
	},
	{
		slug: 'fish-out-of-water',
		name: 'Fish Out of Water',
		description: 'A pixel-art game made with Drason and Max for Global Game Jam 2026.',
		site: { url: 'https://ggj2026.zain.build', host: 'ggj2026.zain.build' },
		repo: 'zmm2025/fish-out-of-water',
		priority: 4,
		image: fishOutOfWater,
		alt: 'A small red fish floating above a sandy sea floor with pixel-art plants.',
		hue: 230,
	},
];

export const repoUrl = (repo: string) => `https://github.com/${repo}`;

/** Where a project's picture and name link to: its site if it has one, otherwise its repository. */
export const primaryUrl = (project: Project) =>
	project.site?.url ?? (project.repo ? repoUrl(project.repo) : undefined);
