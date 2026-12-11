export type Profile = {
	name: string;
	title: string;
	location: string;
	tagline: string;
	intro: string;
	about: string;
	email: string;
	linkedin: string;
	github: string;
	heroImage: string;
	avatarImage: string;
};

export type Project = {
	slug: string;
	title: string;
	role: string;
	year: string;
	summary: string;
	body: string;
	url: string | null;
	thumbnail: string;
	color: string;
	sortOrder: number;
};

export type Inquiry = {
	id: number;
	name: string;
	email: string;
	message: string;
	createdAt: string;
};

export const defaultProfile: Profile = {
	name: 'Javor Vatchkov',
	title: 'Builder Design Engineer',
	location: 'Netherlands',
	tagline:
		'Helping teams ship products that actually work. Understand the problem, design the system, build the software, launch it.',
	intro:
		'20+ years as Product / UX Designer and Developer. I quickly identify and solve user and business problems in environments I am not familiar with. Building software solutions from start to finish with the stack I have to.',
	about:
		'I am a designer who builds. After two decades in product and UX, startups, scale-ups, and enterprise, I take ideas from first conversation to shipped software. Simplicity, functionality, and good taste. Hands-on in complex, technical B2B products, and just as comfortable founding and shipping my own.',
	email: 'hello@javorvatchkov.com',
	linkedin: 'https://www.linkedin.com/in/jvatchkov',
	github: 'https://github.com/javorvatchkov',
	heroImage: '/hero.jpg',
	avatarImage: '/avatar.jpg'
};

export const defaultProjects: Project[] = [
	{
		slug: 'sculptro',
		title: 'Sculptro',
		role: 'Founder & Builder',
		year: '2026',
		summary: 'Intentional AI Sample Sculpting for Music makers.',
		body: 'AI sound generation still behaves like a slot machine: change the prompt and you lose what worked. Sculptro gives producers real control. Sculpt a sample prompt by prompt, building on each decision until it sits in the track.',
		url: 'https://sculptro.app/',
		thumbnail: '/hero.png',
		color: '#00a3ff',
		sortOrder: 1
	},
	{
		slug: 'egocentric',
		title: 'Egocentric',
		role: 'Founder & Builder',
		year: '2025',
		summary: 'A personal operating system for work, memory, and orbit.',
		body: 'Egocentric is a builder product for people who live in their tools. It gathers the threads of a day (notes, calendar, music, mail) into one place you can actually think with.',
		url: null,
		thumbnail: '/hero.png',
		color: '#8ba889',
		sortOrder: 2
	},
	{
		slug: 'bandscheck',
		title: 'Bandscheck',
		role: 'Founder & Builder',
		year: '2026',
		summary: 'Concert discovery as a feed of artists actually playing your city.',
		body: 'Bandscheck is a concert discovery app for iOS, Android, and web. Open a feed of artists who are actually playing nearby, hear a preview, then like, save, invite friends, and buy tickets.',
		url: 'https://bandscheck.com/',
		thumbnail: '/hero.png',
		color: '#00a8b8',
		sortOrder: 3
	},
	{
		slug: 'mypie',
		title: 'MyPie',
		role: 'Co-Founder',
		year: '2023',
		summary: 'Turn listening into automatic micro-donations for artists.',
		body: 'MyPie connects fans and artists directly. Keep listening where you already listen. Activity-based micro-donations make sure the artists you love get supported.',
		url: 'https://mypie.app/',
		thumbnail: '/hero.png',
		color: '#7c3aed',
		sortOrder: 4
	}
];

export type ProjectScreen = {
	src: string;
	alt: string;
	kind: 'desktop' | 'phone';
	note: string;
};

export type ProjectBrief = {
	formats: string[];
	website: string | null;
	problem: string;
	point: string;
	audience: string;
	stack: string[];
};

export const projectBriefs: Record<string, ProjectBrief> = {
	sculptro: {
		formats: ['Desktop app', 'Plugin'],
		website: 'https://sculptro.app/',
		problem:
			'Change one word in an AI sample prompt and the model throws away the take that was almost right. Producers end up rerolling instead of shaping the sound.',
		point:
			'A radar of sonic spokes. Pull punch, glide, or space and the seed stays locked. Stable Audio runs on your machine, then you drag the WAV into the DAW.',
		audience:
			'Music producers and sound designers who want studio-grade samples they can steer, in a desktop app and in the session as a plugin.',
		stack: ['Tauri', 'Rust', 'Stable Audio 3', 'Web Audio']
	},
	bandscheck: {
		formats: ['iPhone', 'Android', 'Web'],
		website: 'https://bandscheck.com/',
		problem:
			'Concert listings tell you who is in town, then send you to another app just to hear if you like them.',
		point:
			'A feed of artists who are actually playing nearby. Each card plays a preview. Like it, save it, invite friends, and buy tickets from the same place.',
		audience:
			'People looking for live music in their city, and groups who want to pick a show and go together.',
		stack: ['Expo', 'Neon', 'Railway']
	},
	mypie: {
		formats: ['Web'],
		website: 'https://mypie.app/',
		problem:
			'Streaming pays artists almost nothing, and fans have no simple way to send money to the people they actually play.',
		point:
			'Set a monthly budget. MyPie splits it across the artists you listened to, by listening time. Lock someone in, leave someone out, or tilt the split toward smaller artists.',
		audience:
			'Fans who already listen on Spotify or Apple Music, and artists who want that attention to pay them directly.',
		stack: ['Stripe', 'Spotify API', 'Apple Music']
	},
	egocentric: {
		formats: ['Desktop'],
		website: null,
		problem:
			'Notes, calendar, music, and mail sit in different tools, so the day is hard to see as one thing.',
		point:
			'One place that gathers those threads so you can think with them, from the orbit of today to a trip you are planning.',
		audience: 'People who live in their tools and want a personal system for work and memory.',
		stack: []
	}
};

export type ProjectTake = {
	src: string;
	label: string;
	title: string;
	note: string;
};

export type ProjectListen = {
	kicker: string;
	title: string;
	lead: string;
	takes: ProjectTake[];
};

export const projectListens: Record<string, ProjectListen> = {
	sculptro: {
		kicker: 'Listen',
		title: 'Night Dream',
		lead: 'One idea, four takes. The seed stays locked. Each sculpt builds on the last, so you can hear the sound move without starting over. Click a take to play it.',
		takes: [
			{
				src: '/work/sculptro/night-dream-seed.mp3',
				label: '00',
				title: 'Seed',
				note: 'The locked idea. Every take after this keeps this sound and moves one quality.'
			},
			{
				src: '/work/sculptro/night-dream-1.mp3',
				label: '01',
				title: 'Sculpt 1',
				note: 'First pass. The seed is still in the take. The sound has started to shift.'
			},
			{
				src: '/work/sculptro/night-dream-2.mp3',
				label: '02',
				title: 'Sculpt 2',
				note: 'Another pass on the same idea. Compare it with the seed and the first sculpt.'
			},
			{
				src: '/work/sculptro/night-dream-3.mp3',
				label: '03',
				title: 'Sculpt 3',
				note: 'The take that is ready to drag into the DAW.'
			}
		]
	}
};

export type ProjectBeat = {
	src: string;
	alt: string;
	title: string;
	note?: string;
};

export const projectBeats: Record<string, ProjectBeat[]> = {
	sculptro: [
		{
			src: '/work/sculptro-sculpt.png',
			alt: 'Sculptro shaping a kick on the radar',
			title: 'Evolve the sound',
			note: 'The take evolves from the seed you already like. Change one quality and that sound stays, so you shape the next step instead of rerolling it.'
		},
		{
			src: '/work/sculptro-spaces.png',
			alt: 'Sculptro library of spaces, projects, and sounds',
			title: 'Library'
		},
		{
			src: '/work/sculptro-kit.png',
			alt: 'Sculptro drum kit laid out on pads',
			title: 'Kit'
		}
	]
};

export const projectScreens: Record<string, ProjectScreen[]> = {
	sculptro: [
		{
			src: '/work/sculptro-sculpt.png',
			alt: 'Sculptro shaping a drum sound',
			kind: 'desktop',
			note: 'Pull one quality on the radar. Punch, tone, or space changes, and the seed you liked stays locked.'
		},
		{
			src: '/work/sculptro-library.png',
			alt: 'Sculptro library of sounds and projects',
			kind: 'desktop',
			note: 'Sounds and projects stay in the library, ready to drop back into a session or the DAW.'
		}
	],
	bandscheck: [
		{
			src: '/work/bandscheck-bingo.jpg',
			alt: 'Bandscheck show Bonkers Bingo',
			kind: 'phone',
			note: 'The feed is the show. Hear the artist on the card and decide before you leave the scroll.'
		},
		{
			src: '/work/bandscheck-cheeky.jpg',
			alt: 'Bandscheck show Cheeky Monday',
			kind: 'phone',
			note: 'Keep moving through who is actually playing. Save the nights you want.'
		},
		{
			src: '/work/bandscheck-show.jpg',
			alt: 'Bandscheck show details and friends going',
			kind: 'phone',
			note: 'Open a night to see who is going, then invite friends and get tickets.'
		}
	],
	egocentric: [
		{
			src: '/work/egocentric-orbit.png',
			alt: 'Egocentric orbit of the day',
			kind: 'desktop',
			note: 'The day as one orbit: what you are in, instead of a pile of separate apps.'
		},
		{
			src: '/work/egocentric-trip.png',
			alt: 'Egocentric trip plan for Milano',
			kind: 'desktop',
			note: 'Plan something further out, like a trip, in the same place you keep the day.'
		}
	]
};

export const processSteps = ['.understand', '.design', '.build', '.launch', '.improve'] as const;

export const heroAside =
	'I design and ship my own products: Sculptro, MyPie, Egocentric, Bandscheck. I bring the same approach to startups that need a founding designer who can build.';

export const setupNote = [
	'I worked on the projects below on my own, with the help of tools like Cursor and Antigravity, hosted on Railway, Neon, and Cloudflare, with AI set up to handle as much of that as possible.',
	'Favorite stack is Rust and Svelte, then React Native and Node. Everything else follows the project-specific needs, so I often have to deep dive into unknown land and figure out things I knew nothing about five minutes ago.'
];
