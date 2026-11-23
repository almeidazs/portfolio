import type { ProfileInput } from '@/types/profile';

export const profile = {
	name: 'Hiago Almeida',
	handle: 'almeidazs',
	role: 'Software Engineer',
	company: { label: 'Rockfeller', href: 'https://rockfeller.com.br' },
	email: 'me@almeidazs.com',
	links: [
		{ label: 'X', href: 'https://x.com/eualmeidazs' },
		{ label: 'GitHub', href: 'https://github.com/almeidazs' },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/almeidazs/' },
	],
	cv: '/cv.pdf',
} satisfies ProfileInput;
