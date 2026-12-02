import type { IconName } from '../components/Icon.astro';

export interface Social {
	icon: IconName;
	/** The service, read out to screen readers. */
	service: string;
	/** The handle or address shown next to the icon. */
	label: string;
	href?: string;
	/** For services with no profile link: the text copied when the handle is clicked. */
	copy?: string;
}

export const profile = {
	name: 'Zain',
	role: 'Software Developer',
	socials: [
		{ icon: 'github', service: 'GitHub', label: '@zmm2025', href: 'https://github.com/zmm2025' },
		{ icon: 'x', service: 'X', label: '@zmm_2025', href: 'https://x.com/zmm_2025' },
		{ icon: 'discord', service: 'Discord', label: '@zmm2025', copy: 'zmm2025' },
		{
			icon: 'mail',
			service: 'Email',
			label: 'zmm2025@gmail.com',
			href: 'mailto:zmm2025@gmail.com',
		},
	] satisfies Social[],
};
