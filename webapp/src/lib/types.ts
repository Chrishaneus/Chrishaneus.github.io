export interface Link {
	label: string;
	url: string;
}

export interface Profile {
	name: string;
	headline: string;
	/** Plain text; blank lines separate paragraphs. */
	bio: string;
	/** Left empty to hide it. */
	location: string;
	/** Left empty to hide it; "Get in touch" then goes to the first link instead. */
	email: string;
	skills: string[];
	links: Link[];
}

export interface Project {
	/** The project's URL: `/projects/<slug>`. Never change it once published, so links stay valid. */
	slug: string;
	title: string;
	/** One or two sentences, shown on cards. */
	summary: string;
	/** Plain text; blank lines separate paragraphs. */
	body: string;
	tags: string[];
	/** The GitHub organization or account that owns the code, when it isn't mine. */
	organization: string;
	/** One per repository; a project split into a client and a server has two. */
	repositories: Link[];
	liveUrl: string;
	featured: boolean;
	year: number;
}
