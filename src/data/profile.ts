import type { IconName } from '../components/Icon.astro';

export interface Social {
	icon: IconName;
	/** The service, read out to screen readers. */
	service: string;
	/** The handle or address, read out to screen readers and shown in the tooltip. */
	label: string;
	href: string;
}

export const profile = {
	name: 'Zain',
	role: 'Software Developer',
	/** Public GitHub repository for this site as "owner/name". */
	repo: 'zmm2025/zain.build',
	socials: [
		{ icon: 'github', service: 'GitHub', label: '@zmm2025', href: 'https://github.com/zmm2025' },
		{ icon: 'x', service: 'X', label: '@zmm_2025', href: 'https://x.com/zmm_2025' },
		{
			icon: 'discord',
			service: 'Discord',
			label: '@zmm2025',
			href: 'https://discord.com/users/393291589327519744',
		},
		{
			icon: 'mail',
			service: 'Email',
			label: 'zmm2025@gmail.com',
			href: 'mailto:zmm2025@gmail.com',
		},
	] satisfies Social[],
};
