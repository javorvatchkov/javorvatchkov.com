export type ContributionDay = {
	date: string;
	count: number;
	level: number;
};

export type ContributionYear = {
	total: number;
	days: ContributionDay[];
};
