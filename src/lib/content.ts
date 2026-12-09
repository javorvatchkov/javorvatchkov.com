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
		'I am a designer who builds. After two decades in product and UX — startups, scale-ups, and enterprise — I take ideas from first conversation to shipped software. Simplicity, functionality, and good taste. Hands-on in complex, technical B2B products, and just as comfortable founding and shipping my own.',
	email: 'hello@javorvatchkov.com',
	linkedin: 'https://www.linkedin.com/in/jvatchkov',
	github: 'https://github.com/javorvatchkov',
	heroImage: '/hero.png',
	avatarImage: '/avatar.jpg'
};

export const defaultProjects: Project[] = [
	{
		slug: 'sculptro',
		title: 'Sculptro',
		role: 'Founder & Builder',
		year: '2026',
		summary: 'Step-by-step AI sound sculpting for music producers.',
		body: 'AI sound generation still behaves like a slot machine: change the prompt and you lose what worked. Sculptro gives producers real control — sculpt a sample prompt by prompt, building on each decision until it sits in the track.',
		url: 'https://www.linkedin.com/company/sculptro',
		thumbnail: '/hero.png',
		color: '#101418',
		sortOrder: 1
	},
	{
		slug: 'bandscheck',
		title: 'Bandscheck',
		role: 'Founder & Builder',
		year: '2026',
		summary: 'Concert discovery as a feed of artists actually playing your city.',
		body: 'Bandscheck is a concert discovery app for iOS, Android, and web. Open a feed of artists who are actually playing nearby, hear a preview, then like, save, invite friends, and buy tickets.',
		url: 'https://www.linkedin.com/company/bandscheck',
		thumbnail: '/hero.png',
		color: '#1a1c20',
		sortOrder: 2
	},
	{
		slug: 'mypie',
		title: 'MyPie',
		role: 'Co-Founder',
		year: '2023',
		summary: 'Turn listening into automatic micro-donations for artists.',
		body: 'MyPie connects fans and artists directly. Keep listening where you already listen; activity-based micro-donations make sure the artists you love get supported.',
		url: 'https://www.linkedin.com/company/mypie',
		thumbnail: '/hero.png',
		color: '#12151a',
		sortOrder: 3
	},
	{
		slug: 'egocentric',
		title: 'Egocentric',
		role: 'Founder & Builder',
		year: '2025',
		summary: 'A personal operating system for work, memory, and orbit.',
		body: 'Egocentric is a builder product for people who live in their tools. It gathers the threads of a day — notes, calendar, music, mail — into one place you can actually think with.',
		url: null,
		thumbnail: '/hero.png',
		color: '#0e1114',
		sortOrder: 4
	}
];

export const processSteps = ['.understand', '.design', '.build', '.launch'] as const;
