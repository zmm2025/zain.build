import type { ImageMetadata } from 'astro';
import pollkadot from '../assets/projects/pollkadot.webp';
import createDisplayWorks from '../assets/projects/create-display-works.webp';
import pocketdex from '../assets/projects/pocketdex.webp';
import nestedPoliticalMap from '../assets/projects/nested-political-map.webp';
import fishOutOfWater from '../assets/projects/fish-out-of-water.webp';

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
	image: ImageMetadata;
	alt: string;
	/** OKLCH hue for designs that give each project its own color. */
	hue: number;
}

export const projects: Project[] = [
	{
		slug: 'pollkadot',
		name: 'Pollkadot',
		description:
			'US election results where every county is sized by its people instead of its land.',
		site: { url: 'https://pollkadot.zain.build', host: 'pollkadot.zain.build' },
		repo: 'zmm2025/Pollkadot',
		image: pollkadot,
		alt: 'A map of the 2024 presidential election drawn as circles, one per county, sized by population.',
		hue: 350,
	},
	{
		slug: 'create-display-works',
		name: 'Create: Display Works',
		description:
			'A Minecraft mod that adds flip-dot displays to Create factories, with more kinds of display on the way.',
		repo: 'zmm2025/Create-Display-Works',
		image: createDisplayWorks,
		alt: 'A wall-sized flip-dot display in Minecraft showing a gear logo, driven by a cogwheel.',
		hue: 90,
	},
	{
		slug: 'pocketdex',
		name: 'PocketDex',
		description: 'Track your Pokémon TCG Pocket cards and see how close each set is to complete.',
		site: { url: 'https://pocketdex.zain.build', host: 'pocketdex.zain.build' },
		repo: 'zmm2025/pocketdex',
		image: pocketdex,
		alt: 'A grid of Pokémon trading cards, each with a count of how many are owned.',
		hue: 290,
	},
	{
		slug: 'nested-political-map',
		name: 'Nested political map',
		description:
			'One picture of the US that reads as states from far away, counties up close and towns closer still.',
		site: {
			url: 'https://zmm2025.github.io/nested-political-map/',
			host: 'zmm2025.github.io/nested-political-map',
		},
		repo: 'zmm2025/nested-political-map',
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
		image: fishOutOfWater,
		alt: 'A small red fish floating above a sandy sea floor with pixel-art plants.',
		hue: 230,
	},
];

export const repoUrl = (repo: string) => `https://github.com/${repo}`;

/** Where a project's picture and name link to: its site if it has one, otherwise its repository. */
export const primaryUrl = (project: Project) =>
	project.site?.url ?? (project.repo ? repoUrl(project.repo) : undefined);
