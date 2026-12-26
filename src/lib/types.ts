/**
 * Content model.
 *
 * These types mirror the collections this site expects from a headless CMS.
 * Today the data lives in `src/lib/content/*.json`; the shapes are deliberately
 * Directus-flavoured (`id`, `status`, `sort`, snake_case fields, ISO dates) so
 * that swapping the JSON for API responses is a change in `content.ts` only.
 */

/** Anything `Figure` can render: a base path plus the widths on disk. */
export type Image = {
	/** Path without width suffix or extension, e.g. `/images/crowd`. */
	src: string;
	/** Rendered widths available on disk, ascending. */
	widths: number[];
	width: number;
	height: number;
	alt: string;
};

/** One picture behind the home hero, ready to render. */
export type HeroSlide = {
	id: string;
	src: string;
	srcset: string;
	width: number;
	height: number;
	/** CSS `object-position`; the hero's default framing when absent. */
	position?: string;
};

export type Link = {
	label: string;
	url: string;
};

export type NavItem = {
	label: string;
	href: string;
};

/* -------------------------------------------------------------- singleton: site */

export type Site = {
	id: 'site';
	title: string;
	tagline: string;
	/** Johannes 1,5 — set in the footer under the motto. */
	verse: { text: string; lang: string };
	presenter: string;
	description: string;
	url: string;
	locale: string;
	navigation: NavItem[];
	legal_navigation: NavItem[];
	socials: { platform: string; handle: string; url: string }[];
	organisation: {
		name: string;
		street: string;
		postal_code: string;
		city: string;
		country: string;
		email: string;
		press_email: string;
		board: string[];
		register_court: string;
		register_number: string;
	};
	bank: { holder: string; bank: string; bic: string; iban: string };
	contact: {
		intro: string;
		/** POST target for the contact form. `null` falls back to a mailto: draft. */
		form_endpoint: string | null;
		subjects: string[];
	};
};

/* --------------------------------------------------------- collection: festivals */

export type Band = {
	id: string;
	sort: number;
	/** Billing tier — 1 is top of the poster. Drives type size in the line-up. */
	tier: 1 | 2 | 3;
	name: string;
	origin: string | null;
	genre: string;
	image: string | null;
	/** CSS `object-position` that keeps the faces in frame when the photo is cropped. */
	image_focus?: string;
	/** YouTube video id. */
	video: string | null;
};

export type Venue = {
	name: string;
	legal_name?: string;
	street: string;
	postal_code: string;
	city: string;
	url: string;
};

export type FaqItem = {
	id: string;
	sort: number;
	question: string;
	answer: string[];
	link?: Link;
	/** Renders the association's bank details underneath the answer. */
	bank?: boolean;
};

export type RunningOrderSlot = {
	day: string;
	time: string;
	band: string;
	/** Doors open rather than a band slot. */
	doors?: boolean;
	/** End of the set, `HH:MM`. The signage at /ps estimates it when absent. */
	end?: string;
};

export type SideProgrammeItem = {
	day: string;
	time: string;
	title: string;
	/** Where in the venue, e.g. `Café`. */
	place: string;
};

export type Festival = {
	id: string;
	status: string;
	sort: number;
	state: 'upcoming' | 'past';
	year: number;
	slug: string;
	title: string;
	date_start: string;
	date_end: string;
	date_label: string;
	date_short: string;
	venue: Venue;
	poster: string | null;
	tickets: {
		/** The online shop; `null` once tickets are only sold at the door. */
		url: string | null;
		provider: string | null;
		note: string;
		prices: {
			label: string;
			amount: number;
			currency: string;
		}[];
	};
	running_order: RunningOrderSlot[];
	running_order_note: string;
	/** Welcome, interviews, … away from the stage. */
	side_programme?: SideProgrammeItem[];
	lineup: Band[];
	faq: FaqItem[];
	travel: { body: string[]; link: Link; map_url: string };
};

/** A coming edition that is announced before it goes on sale: date and first bands. */
export type FestivalAnnouncement = {
	id: string;
	status: string;
	sort: number;
	year: number;
	title: string;
	date_start: string;
	date_end: string;
	date_label: string;
	/** Confirmed so far, in the order they were announced. */
	bands: { name: string; logo: string | null }[];
};

export type ArchivedFestival = {
	id: string;
	status: string;
	sort: number;
	year: number;
	date_label: string;
	title: string;
	city: string | null;
	venue: string | null;
	poster: string | null;
	lineup: string[];
	note: string | null;
};

/* ---------------------------------------------------------- collection: partners */

/** Funders, partners and sponsors, credited on the signage at /ps. */
export type Partner = {
	id: string;
	status: string;
	sort: number;
	name: string;
	/** On a light ground. `null` sets the name as type instead. */
	logo: string | null;
	url: string | null;
};

/* ---------------------------------------------------------- collection: concerts */

export type Concert = {
	id: string;
	status: string;
	sort: number;
	state: 'upcoming' | 'past';
	date: string;
	date_label: string;
	title: string;
	subtitle: string | null;
	support: string[];
	venue: string;
	city: string;
	tickets_url: string | null;
	/** Running order on the night, e.g. doors and set times ("18:00"). */
	schedule?: { label: string; time: string }[];
	/** Box-office note shown next to the ticket button. */
	box_office?: string;
	image: Image | null;
	description: string[];
	quote?: { text: string; source: string };
};

export type ArchivedConcert = {
	id: string;
	status: string;
	sort: number;
	date: string;
	date_label: string;
	title: string;
	city: string | null;
	lineup: string[];
	description: string[];
	note: string | null;
};

/* ----------------------------------------------------------- singleton: podcast */

export type PodcastEpisode = {
	id: string;
	status: string;
	number: number;
	date: string;
	date_label: string;
	title: string;
	guest: string | null;
	description: string;
};

export type Podcast = {
	id: 'podcast';
	title: string;
	description: string;
	platforms: { name: string; url: string }[];
	episodes: PodcastEpisode[];
};

/* ------------------------------------------------------------ collection: photos */

export type Photo = Image & {
	id: string;
	status: string;
	sort: number;
	caption: string;
	year: number;
};

/* --------------------------------------------- collection: boe_galleries (Directus) */

/** One picture in a festival gallery; the file itself lives in Directus. */
export type GalleryPhoto = {
	id: string;
	/** Directus asset URL; takes `?width=…` transforms. */
	url: string;
	width: number;
	height: number;
	alt: string;
};

/** The pictures of one festival edition, grouped by band in running order. */
export type Gallery = {
	year: number;
	title: string;
	date_label: string | null;
	photographer: string | null;
	bands: { name: string; photos: GalleryPhoto[] }[];
};

/* ------------------------------------------------------------- singleton: pages */

export type Section = {
	heading: string;
	body: string[];
};

export type Pages = {
	home: {
		id: 'home';
		aftermovie: { title: string; video: string; caption: string };
		/** The hero between two editions, when no festival is on sale. */
		thanks: {
			heading: string;
			text: string;
			/** A Directus asset URL; takes `?width=…` transforms. */
			image: { url: string; width: number; height: number; position?: string };
		};
		intro: string[];
	};
	about: {
		id: 'about';
		title: string;
		lead: string;
		body: string[];
		pull_quote: string;
		facts: { label: string; value: string }[];
	};
	imprint: {
		id: 'imprint';
		title: string;
		sections: Section[];
	};
};

export type Privacy = {
	id: 'privacy';
	title: string;
	updated: string;
	sections: { id: string; level: 2 | 3; heading: string; body: string[] }[];
};

/** A concert photo from Lux in Tenebris, the club's concert photography. */
export type LuxPhoto = {
	id: string;
	/** Directus asset URL; takes `?width=…` transforms. */
	url: string;
	width: number;
	height: number;
	band: string;
	festival: string;
	year: number;
};
