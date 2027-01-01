/** Production SEO + JSON-LD + clinic constants (apex canonical). */
export const SITE_ORIGIN = "https://kindpsychology.ca";
export const PRACTICE_NAME = "Kind Psychology";
export const PROVIDER_NAME = "Dr. Hilary Scott-Row, C.Psych.";
export const CREDENTIALS = "Licensed Clinical and School Psychologist";
export const CPBAO_LICENSE = "400054";

export const CLINIC_ADDRESS = {
	street: "347 Jane Street, Suite 6",
	neighbourhood: "Baby Point",
	locality: "Toronto",
	region: "ON",
	postalCode: "M6S 3Z3",
	country: "CA",
} as const;

export const CLINIC_CONTACT = {
	phoneDisplay: "(647) 961-5463",
	phoneVanity: "(647) 961-KIND",
	phoneHref: "tel:+16479615463",
	email: "dr.hilary@kindpsychology.ca",
	emailHref: "mailto:dr.hilary@kindpsychology.ca",
	hoursSummary: "Monday to Thursday, 9:30 am – 6:30 pm · Friday, 9:30 am – 2:30 pm",
} as const;

export const AFFILIATIONS = [
	{
		short: "CPBAO",
		name: "College of Psychologists and Behaviour Analysts of Ontario",
		detail: `License #${CPBAO_LICENSE}`,
		logo: "/affiliations/cpbao-en.svg",
		width: 525,
		height: 120,
	},
	{
		short: "OPA",
		name: "Ontario Psychological Association",
		detail: "Professional member",
		logo: "/affiliations/opa-logo.png",
		width: 334,
		height: 124,
	},
] as const;
