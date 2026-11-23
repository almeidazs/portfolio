export interface ProfileLink {
	label: string;
	href: string;
}

export interface Profile {
	/** Full name, used in the heading and copyright. */
	name: string;
	/** Handle without `@`, shown top-left. */
	handle: string;
	role: string;
	company: ProfileLink;
	email: string;
	links: ProfileLink[];
	/** Path under `public/`. */
	cv?: string;
}

export type ProfileInput = Omit<Profile, 'links'> &
	Partial<Pick<Profile, 'links'>>;

export interface IntroProps {
	profile: Profile;
}
