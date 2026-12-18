import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/Icon.astro';
import worldCoaster from '../assets/projects/world-coaster.webp';
import worldCoasterVideo from '../assets/projects/world-coaster.mp4';
import driftline from '../assets/projects/driftline.webp';
import driftlineVideo from '../assets/projects/driftline.mp4';
import pollkadot from '../assets/projects/pollkadot.webp';
import pollkadotVideo from '../assets/projects/pollkadot.mp4';
import createDisplayWorks from '../assets/projects/create-display-works.webp';
import pocketdex from '../assets/projects/pocketdex.webp';
import pocketdexVideo from '../assets/projects/pocketdex.mp4';
import nestedPoliticalMap from '../assets/projects/nested-political-map.webp';
import nestedPoliticalMapVideo from '../assets/projects/nested-political-map.mp4';
import fishOutOfWater from '../assets/projects/fish-out-of-water.webp';
import fishOutOfWaterVideo from '../assets/projects/fish-out-of-water.mp4';
import acmcStudiosWebsite from '../assets/projects/acmc-studios-website.webp';
import funkyTown from '../assets/projects/funky-town.webp';
import funkyTownVideo from '../assets/projects/funky-town.mp4';
import fixMyWishlist from '../assets/projects/fix-my-wishlist.webp';
import fixMyWishlistVideo from '../assets/projects/fix-my-wishlist.mp4';

export interface ProjectStat {
	label: string;
	value: string;
}

export interface ProjectLink {
	label: string;
	url: string;
	icon?: IconName;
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
		/** Action-oriented button label (defaults to "Visit site"). */
		label?: string;
		/** Leading icon shown inside the primary button (defaults to "link"). */
		icon?: IconName;
	};
	/** Public GitHub repository as "owner/name". Leave out for private repositories. */
	repo?: string;
	/** Additional external links shown alongside the site and repository links. */
	links?: ProjectLink[];
	/** Custom label/value metadata shown at the foot of the patch when there is no public `repo`. */
	stats?: ProjectStat[];
	/**
	 * How prominent the project is on the page: 1 is the top tier, then 2, 3 and so on. Lower numbers
	 * come first and get the wider patch when they share a row with a higher number. Projects in the
	 * same tier keep their order in this file. See `layOutQuilt` in `src/lib/quilt.ts`.
	 */
	priority: number;
	image: ImageMetadata;
	/** Optional silent MP4 preview URL (e.g. an imported `.mp4` asset): plays on hover, or in view on touch screens. Falls back to zoom when omitted. */
	video?: string;
	alt: string;
	/** OKLCH hue for designs that give each project its own color. */
	hue: number;
}

export const projects: Project[] = [
	{
		slug: 'world-coaster',
		name: 'World Coaster',
		description:
			'Ride a roller coaster across all seven continents. Look around in 360° or jump to any of 100 stops, from the Eiffel Tower to the depths of the Pacific.',
		site: {
			url: 'https://coaster.zain.build',
			host: 'coaster.zain.build',
			label: 'Take a ride',
			icon: 'play',
		},
		stats: [
			{ label: 'Source', value: 'Private' },
			{ label: 'Status', value: 'Live' },
			{ label: 'Language', value: 'TypeScript' },
		],
		priority: 1,
		image: worldCoaster,
		video: worldCoasterVideo,
		alt: 'Red roller coaster rails climb above Paris beside the Eiffel Tower.',
		hue: 15,
	},
	{
		slug: 'fix-my-wishlist',
		name: 'Fix My Wishlist',
		description:
			'An online tool that helps you re-rank and reorder your Steam wishlist through quick head-to-head picks.',
		site: {
			url: 'https://fixmywishlist.zain.build',
			host: 'fixmywishlist.zain.build',
			label: 'Fix your wishlist',
			icon: 'ranked',
		},
		stats: [
			{ label: 'Source', value: 'Private' },
			{ label: 'Status', value: 'Live' },
			{ label: 'Language', value: 'TypeScript' },
		],
		priority: 1,
		image: fixMyWishlist,
		video: fixMyWishlistVideo,
		alt: 'Two Steam game cards side by side, Star Birds and Parcel Simulator, under the prompt "Which game do you want more?" and a progress bar.',
		hue: 205,
	},
	{
		slug: 'driftline',
		name: 'Driftline',
		description:
			'Swing through rings, skim lakes, and ride dragons across 13 regions. Each region has its own score that builds as you gain speed.',
		site: {
			url: 'https://driftline.zain.build',
			host: 'driftline.zain.build',
			label: 'Play game',
			icon: 'play',
		},
		stats: [
			{ label: 'Source', value: 'Private' },
			{ label: 'Status', value: 'Live' },
			{ label: 'Language', value: 'TypeScript' },
		],
		priority: 1,
		image: driftline,
		video: driftlineVideo,
		alt: 'A turquoise dragon flies among golden rings above a green valley, with a ringed planet on the horizon.',
		hue: 185,
	},
	{
		slug: 'acmc-studios-website',
		name: 'ACMC Studios Website',
		description:
			"A custom storefront website for ACMC Studios that stays in sync with the shop's Etsy catalog.",
		stats: [
			{ label: 'Source', value: 'Private' },
			{ label: 'Status', value: 'In development' },
			{ label: 'Language', value: 'Astro' },
		],
		priority: 2,
		image: acmcStudiosWebsite,
		alt: 'A storefront homepage with a carousel of product collections, led by Ryobi battery holders, above a row of featured items.',
		hue: 115,
	},
	{
		slug: 'funky-town',
		name: 'Funky Town',
		description:
			'Seven free radio stations that compose original music in your browser, from jazz funk to phonk.',
		site: {
			url: 'https://funky.zain.build/',
			host: 'funky.zain.build',
			label: 'Listen now',
			icon: 'play',
		},
		stats: [
			{ label: 'Source', value: 'Private' },
			{ label: 'Status', value: 'Live' },
			{ label: 'Language', value: 'TypeScript' },
		],
		priority: 2,
		image: funkyTown,
		video: funkyTownVideo,
		alt: 'Funky Town playing Liquid Vision on the Phonk station beside a record sleeve with a cat driving a red car.',
		hue: 45,
	},
	{
		slug: 'create-display-works',
		name: 'Create: Display Works',
		description: 'A Minecraft mod that adds new display hardware to Create factories.',
		repo: 'zmm2025/Create-Display-Works',
		priority: 2,
		image: createDisplayWorks,
		alt: 'A wall-sized flip-dot display in Minecraft showing a gear logo, driven by a cogwheel.',
		hue: 90,
	},
	{
		slug: 'pocketdex',
		name: 'PocketDex',
		description:
			'A companion app for Pokémon TCG Pocket that tracks your collection and helps you decide which pack to open next.',
		site: {
			url: 'https://pocketdex.zain.build',
			host: 'pocketdex.zain.build',
			label: 'Open app',
			icon: 'globe',
		},
		repo: 'zmm2025/pocketdex',
		priority: 3,
		image: pocketdex,
		video: pocketdexVideo,
		alt: 'A grid of Pokémon TCG Pocket cards, each badged with the number of copies owned.',
		hue: 290,
	},
	{
		slug: 'pollkadot',
		name: 'Pollkadot',
		description:
			'An interactive map of US election results where counties are scaled by population instead of land mass.',
		site: {
			url: 'https://pollkadot.zain.build',
			host: 'pollkadot.zain.build',
			label: 'Explore map',
			icon: 'map',
		},
		repo: 'zmm2025/Pollkadot',
		priority: 3,
		image: pollkadot,
		video: pollkadotVideo,
		alt: 'A map of the 2024 US presidential election drawn as circles, one per county, scaled by population and colored by vote share.',
		hue: 350,
	},
	{
		slug: 'nested-political-map',
		name: 'Nested Political Map',
		description:
			'A static map of the US where states resolve into counties and towns as you zoom in.',
		site: {
			url: 'https://zmm2025.github.io/nested-political-map/',
			host: 'zmm2025.github.io/nested-political-map',
			label: 'Explore map',
			icon: 'map',
		},
		repo: 'zmm2025/nested-political-map',
		priority: 4,
		image: nestedPoliticalMap,
		video: nestedPoliticalMapVideo,
		alt: 'A map of the United States where each state is filled with a patchwork of similar shades.',
		hue: 155,
	},
	{
		slug: 'fish-out-of-water',
		name: 'Fish Out of Water',
		description:
			'A small pixel-art game prototype made with Drason and Max for Global Game Jam 2026.',
		site: {
			url: 'https://ggj2026.zain.build/fish-out-of-water.html',
			host: 'ggj2026.zain.build',
			label: 'Play game',
			icon: 'play',
		},
		repo: 'zmm2025/fish-out-of-water',
		links: [
			{
				label: 'Global Game Jam',
				url: 'https://globalgamejam.org/games/2026/fish-out-water-1',
				icon: 'ggj',
			},
		],
		priority: 5,
		image: fishOutOfWater,
		video: fishOutOfWaterVideo,
		alt: 'A small red pixel-art fish swimming above a sandy seafloor lined with plants and coral.',
		hue: 230,
	},
];

export const repoUrl = (repo: string) => `https://github.com/${repo}`;

/** Where a project's picture links to: its live site, if it has one (never the GitHub repo). */
export const primaryUrl = (project: Project) => project.site?.url;

// Let our projects attribute visits to the portfolio without sharing the page path or query.
export const projectLinkAttrs = (href: string) => ({
	href,
	target: '_blank',
	rel: 'noopener',
	referrerpolicy: new URL(href).hostname.endsWith('.zain.build') ? 'strict-origin' : 'no-referrer',
} as const);

/** Short host/destination text shown on the screenshot hover badge. */
export const primaryHost = (project: Project) => project.site?.host;
