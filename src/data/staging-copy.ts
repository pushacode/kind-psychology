/**
 * Bracket-free staging filler until client copy. Swap per page at launch.
 */

export const CTA_BOOK = "Book a consultation";

export const heroLead =
	"You know your child. We will help you understand them and plan sensible next steps.";

export const heroMeta = {
	ages: "Ages served: to be confirmed",
	wait: "Current wait time: to be confirmed",
	format: "In person and virtual options: to be confirmed",
};

export const photoRoom =
	"Clinic photography will appear here. The assessment room will be shown in daylight, without identifiable children.";

export const routeAssessment =
	"Learn how a child autism assessment works, what is included, and what you receive at the end.";
export const routeTherapy =
	"Ongoing psychotherapy for children and support for parents, with clear expectations for sessions and format.";

export const parentWorries = [
	"I notice patterns other people dismiss, and I am not sure where to start.",
	"I worry about waitlists, school support, and how to explain this to my child.",
	"I want a thorough process with plain language, not rushed labels.",
];

export const parentWorryIntro =
	"Parents often arrive unsure whether they are overreacting or finally naming something important.";

export const parentWorriesHeading = {
	strong: "Parent worries,",
	muted: " in their own words.",
};

export const therapyTeaserHeading = {
	strong: "Psychotherapy",
	muted: " for children and parents.",
};

export const feesTeaserHeading = {
	strong: "Fees",
	muted: " stated before you commit.",
};

export const bookCtaHeading = {
	strong: "Book a consultation.",
	muted: " We will confirm format and timing.",
};

export const faqSectionHeading = {
	strong: "Questions parents ask,",
	muted: " answered plainly.",
};

export const parentWorryItems = [
	{ label: "Where to start", quote: parentWorries[0] },
	{ label: "Support and timing", quote: parentWorries[1] },
	{ label: "Clarity over speed", quote: parentWorries[2] },
] as const;

export const homeTherapyHighlights = [
	{
		label: "Regulation",
		text: "Attention to nervous systems, emotions, and what helps your child feel safe.",
	},
	{
		label: "Relationships",
		text: "Work that includes family context, school, and the stories you already carry.",
	},
	{
		label: "Practical goals",
		text: "Session length and format confirmed up front, with goals you can recognize week to week.",
	},
] as const;

export const homeFeesHighlights = [
	{
		label: "Assessment fee",
		text: "What the autism assessment includes, stated before you commit.",
	},
	{
		label: "Therapy sessions",
		text: "How psychotherapy is billed and what appears on receipts.",
	},
	{
		label: "Insurance",
		text: "Information for submitting claims, without promising specific coverage.",
	},
] as const;

export const assessmentSteps = [
	{
		title: "Talk with us",
		duration: "Length, format, and fee confirmed before you commit",
		summary:
			"A brief conversation to understand your concerns and whether an assessment is the right next step.",
		experience:
			"Details for families about how children are supported before the first in-person visit will be added here.",
	},
	{
		title: "Parent interview",
		duration: "Length and preparation guidance provided when you book",
		summary:
			"A structured interview about development, health, and daily life, with space for your questions.",
		experience:
			"How children wait, what they can bring, and how breaks are handled will be described here.",
	},
	{
		title: "Time with your child",
		duration: "Number and length of sessions confirmed for your child",
		summary:
			"Play-based and structured activities suited to your child's age and comfort, with pauses as needed.",
		experience:
			"What the room feels like, how staff introduce activities, and how sensory needs are supported.",
	},
	{
		title: "School and other input",
		duration: "When applicable, with your consent",
		summary:
			"Information from school or other providers may be requested to understand your child in context.",
		experience:
			"How information is collected and shared with you before it is included in the assessment.",
	},
	{
		title: "Feedback meeting",
		duration: "Scheduled after assessment activities are complete",
		summary:
			"A meeting to discuss findings, answer questions, and talk through recommended next steps.",
		experience:
			"Who typically attends, how findings are explained, and how children are involved when appropriate.",
	},
	{
		title: "Your report and next steps",
		duration: "Report turnaround stated in your fee information",
		summary:
			"A written report suitable for school, medical, and funding processes, explained in plain language.",
		experience:
			"How the report is delivered and what follow-up support is available through Kind Psychology.",
	},
] as const;

export const assessmentFaq = [
	{
		question: "How long does a child autism assessment take?",
		answer:
			"Typical timelines and what happens in each stage are outlined on this page. Exact timing for your family is confirmed when you book.",
	},
	{
		question: "What should we bring to the first visit?",
		answer:
			"A preparation checklist will be provided before your appointment. It will include any school reports or prior assessments you wish to share.",
	},
	{
		question: "Can we use the report for school or funding?",
		answer:
			"Reports are written for clinical and educational planning. Specific uses depend on program requirements; we explain this at the feedback meeting.",
	},
];

export const assessmentPathFooter =
	"Total timeline and assessment fee will be stated here once confirmed. See the fees page for the latest information.";

export const homePsychotherapyTeaser =
	"Psychotherapy for children and support for parents, with attention to regulation, relationships, and practical goals. Session length and format are confirmed when you enquire.";

export const homeFeesTeaser =
	"Assessment and psychotherapy fees, what each fee includes, and how receipts are issued will be summarized here.";

export const homeBookSection =
	"Clinic address, transit and parking notes, and accessibility details will be listed here. A map link will be added when the location is published.";

export const assessmentIntro =
	"Child autism assessments for families in Toronto who want a careful, neuroaffirming process with clear communication at every step.";

export const assessmentPageTitle = {
	strong: "Child autism assessment",
	muted: " in Toronto.",
};

export const assessmentHeroCollage = {
	primary: {
		chip: "Assessment space",
		src: "/therapy-room.webp",
		alt: "Bright, calm assessment room at Kind Psychology",
		width: 640,
		height: 800,
	},
	secondary: {
		chip: "Dr. Hilary Scott-Row, C.Psych.",
		chipDark: true,
		src: "/Dr-Hilary-Scott-Row.jpg",
		alt: "Dr. Hilary Scott-Row, Licensed Clinical and School Psychologist",
		width: 280,
		height: 350,
	},
} as const;

export const psychotherapyHeroCollage = {
	primary: {
		chip: "Therapy space",
		src: "/therapy-room.webp",
		alt: "Calm therapy room at Kind Psychology",
		width: 640,
		height: 800,
	},
	secondary: {
		chip: "Dr. Hilary Scott-Row, C.Psych.",
		chipDark: true,
		src: "/Dr-Hilary-Scott-Row.jpg",
		alt: "Dr. Hilary Scott-Row, Licensed Clinical and School Psychologist",
		width: 280,
		height: 350,
	},
} as const;

export const assessmentContentHeadings = {
	whoFor: { strong: "Who it's for", muted: "." },
	signs: { strong: "Signs parents notice", muted: "." },
	childExperience: { strong: "What your child will experience", muted: "." },
	diagnosing: { strong: "Who diagnoses", muted: "." },
	report: { strong: "What's in the report", muted: "." },
	feesTimeline: { strong: "Fee and timeline", muted: "." },
} as const;

export const assessmentPageCta = {
	strong: "Book a consultation.",
	muted: " Ask about the assessment path.",
};

export const psychotherapyIntro =
	"Therapy for children and support for parents, with clear goals and a pace that respects your family's capacity.";

export const psychotherapyPageTitle = {
	strong: "Psychotherapy",
	muted: " in Toronto.",
};

export const psychotherapyTopicsHeading = {
	strong: "What therapy includes",
	muted: " at Kind Psychology.",
};

export const psychotherapyTopicsIntro =
	"Each topic below will be expanded with clinic-approved copy. Use it as a map of what to expect when you enquire.";

export const assessmentSections = {
	whoFor:
		"Families with questions about autism, development, or school and social concerns. Age ranges and referral questions accepted at intake will be listed here.",
	signs:
		"Common reasons parents reach out include differences in communication, sensory needs, routines, or social understanding. Specific language will be reviewed with the clinic.",
	childExperience:
		"The clinic room, pace of activities, break options, and sensory supports will be described here so children know what to expect.",
	diagnosing:
		"Information about the diagnosing clinician, college registration, and scope of practice will appear here.",
	report:
		"Report sections, plain-language summary, and typical uses for school and clinical follow-up will be outlined here.",
	feesTimeline:
		"Typical length of the assessment pathway and fee structure are on the fees page; a short summary will sit here.",
};

export const therapySections = {
	who:
		"Ages, presentations, and when therapy is a good fit will be described here once confirmed with the clinic.",
	issues: "Themes commonly addressed in therapy will be listed in consultation with Dr. Scott-Row.",
	approach:
		"Therapeutic approach, collaboration with parents, and how goals are set will be summarized here.",
	firstSession:
		"What happens in a first session, including consent and planning, will be outlined here.",
	format:
		"In-person and virtual session options across Ontario will be confirmed here.",
	parentSupport: "How parent sessions complement child therapy will be described here.",
	afterAssessment:
		"Support following a completed autism assessment, when offered, will be explained here.",
};

export const therapyTopics = [
	{ label: "Who she sees", text: therapySections.who },
	{ label: "Issues", text: therapySections.issues },
	{ label: "Approach", text: therapySections.approach },
	{ label: "A first session", text: therapySections.firstSession },
	{ label: "Format and length", text: therapySections.format },
	{ label: "Parent support", text: therapySections.parentSupport },
	{ label: "After an assessment", text: therapySections.afterAssessment },
] as const;

export const psychotherapyPageCta = {
	strong: "Book a consultation.",
	muted: " Enquire about therapy.",
};

export const feesPageTitle = {
	strong: "Autism assessment fees",
	muted: " in Toronto.",
};

export const feesPageIntro =
	"Assessment and psychotherapy fees, what each fee includes, and how receipts are issued for insurance.";

export const feesContentHeadings = {
	assessment: { strong: "Assessment price", muted: "." },
	covers: { strong: "What's included", muted: "." },
	extras: { strong: "What may cost extra", muted: "." },
	therapy: { strong: "Psychotherapy fees", muted: "." },
	receipts: { strong: "Insurance and receipts", muted: "." },
	deposits: { strong: "Deposits and payment plans", muted: "." },
	cancellations: { strong: "Cancellations", muted: "." },
	tax: { strong: "Medical expense tax credit", muted: "." },
} as const;

export const aboutPageTitle = {
	strong: "Dr. Hilary Scott-Row",
	muted: ", C.Psych.",
};

export const aboutContentHeadings = {
	registration: { strong: "Registration", muted: "." },
	training: { strong: "Training", muted: "." },
	experience: { strong: "Experience with children", muted: "." },
	languages: { strong: "Languages", muted: "." },
	collaboration: { strong: "Professionals she works with", muted: "." },
} as const;

export const privacyPageTitle = {
	strong: "Privacy policy",
	muted: ".",
};

export const contactPageTitle = {
	strong: "Contact Kind Psychology",
	muted: ".",
};

export const privacyContentHeadings = {
	collect: { strong: "What we collect", muted: "." },
	why: { strong: "Why we collect it", muted: "." },
	who: { strong: "Who sees information", muted: "." },
	storage: { strong: "Storage and retention", muted: "." },
	rights: { strong: "Your rights", muted: "." },
	confidentiality: { strong: "Parents, children, and confidentiality", muted: "." },
	analytics: { strong: "Analytics and cookies", muted: "." },
	commission: { strong: "Complaints", muted: "." },
} as const;

export const meetProviderHeading = {
	strong: "Meet Dr. Hilary Scott-Row,",
	muted: " C.Psych.",
};

export const meetProvider = {
	bio: "Registration with the College of Psychologists of Ontario, training background, and experience working with children and families will be expanded here.",
	stance:
		"Neuroaffirming and strengths-based language used in assessment and therapy will be stated here once finalized with the clinic.",
};

export const footerTagline =
	"Kind Psychology · Toronto · Child autism assessments and psychotherapy";

export const contact = {
	lead: "Use the form for non-urgent enquiries. Response times and clinic hours will be listed here.",
	phoneEmail: "Phone number and clinic email will appear here.",
	location:
		"Directions, transit, parking, and accessibility notes for the office will be added here.",
	crisis:
		"This form is not for emergencies. If you or someone else is in immediate danger, call 911 or go to the nearest emergency department.",
	formUnavailable:
		"The contact form is temporarily unavailable on this preview. Please check back or use the email address listed above when it is published.",
	agePlaceholder: "Child's age or age range",
	thankYou:
		"Thank you for your message. You can expect a reply within the timeframe stated on this page once clinic hours are confirmed.",
};

export const feesSections = {
	assessment: "Assessment fee amount will be published here.",
	covers: "What the assessment fee includes, by stage, will be listed here.",
	extras: "School meetings, letters, and other additional services will be described here.",
	therapy: "Psychotherapy session fees and billing rhythm will be outlined here.",
	receipts: "How receipts reflect registration and credentials for insurance purposes.",
	deposits: "Deposits, payment methods, and any payment plans will be confirmed here.",
	cancellations: "Cancellation and rescheduling policy will be stated here.",
	tax: "General information about fees and taxes, not individual tax advice.",
};

export const privacySections = {
	collect: "Personal health information collected through the clinic and website will be summarized in line with PHIPA.",
	why: "Purposes for collecting and using personal health information will be explained here.",
	who: "Circumstances in which information is shared, with consent or as required by law.",
	storage: "How records are stored, protected, and retained.",
	rights: "Your rights under PHIPA and how to make a request or complaint.",
	confidentiality:
		"How information is handled when parents, children, or teens are involved in care will be explained here.",
	contact: "How to contact the clinic about privacy questions.",
	analytics: "Use of cookies or analytics on this website, if any, will be disclosed here.",
	commission: "Contact information for the Information and Privacy Commissioner of Ontario.",
};

export const aboutSections = {
	registration: "College register link and registration number will be provided here.",
	training: "Education and professional training background.",
	experience: "Clinical experience with children, families, and schools.",
	languages: "Languages offered for assessment and therapy.",
	collaboration: "How Kind Psychology works with schools, physicians, and other professionals.",
};

export const therapyFaq = [
	{
		question: "Who do you see in psychotherapy?",
		answer:
			"Age ranges and presentations accepted in therapy will be listed here once confirmed with the clinic.",
	},
	{
		question: "Are virtual sessions available?",
		answer:
			"Session format and whether virtual care is offered across Ontario will be confirmed here.",
	},
];