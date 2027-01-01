/**
 * Kind Psychology — authoritative site copy from Kind Psychology website copy.md.
 */

export const CTA_HEADER = "Book a free call";
export const CTA_BOOK = "Book a free 15-minute call";
export const CTA_CONSULT = "Book a free 15-minute call";

export const homeHero = {
	seoH1: "Psychological assessments and therapy for children and teens in Toronto",
	displayTitle: "Strengths-based, family-focused and neuro-affirming care",
	lead: "Some children are working twice as hard as anyone realizes. Dr. Hilary Scott-Row helps children, teens and their parents understand what is going on, and works out with them what will help.",
	locationNote:
		"Appointments take place in person at 347 Jane Street in Toronto, and online for families anywhere in Ontario.",
	secondaryCta: "See assessment options",
} as const;

export const homeHeroCollage = {
	primary: {
		chip: "Warm, calm care",
		src: "/illustrations/home-conversation.webp",
		alt: "Illustration of a child and psychologist talking warmly in comfortable armchairs",
		width: 960,
		height: 1200,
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

export const assessmentHeroCollage = {
	primary: {
		chip: "Strengths & needs",
		src: "/illustrations/assessments-mind-map.webp",
		alt: "Illustration of a child’s profile filled with symbols of learning, strengths and curiosity",
		width: 960,
		height: 1200,
	},
	secondary: {
		chip: "Dr. Hilary Scott-Row, C.Psych.",
		chipDark: true,
		src: "/Dr_Hilary_Scott_row_2.jpeg",
		alt: "Dr. Hilary Scott-Row, Licensed Clinical and School Psychologist",
		width: 900,
		height: 900,
	},
} as const;

export const autismHeroCollage = {
	primary: {
		chip: "Neuro-affirming care",
		src: "/illustrations/autism-favourite-things.webp",
		alt: "Illustration of a child wearing headphones looking up at a starry sky filled with favourite things",
		width: 960,
		height: 1200,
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
		chip: "Whole-child therapy",
		src: "/illustrations/therapy-untangling.webp",
		alt: "Illustration of two people facing each other as tangled thoughts gently untangle into calm",
		width: 960,
		height: 1200,
	},
	secondary: {
		chip: "Dr. Hilary Scott-Row, C.Psych.",
		chipDark: true,
		src: "/Dr_Hilary_Scott_row_1.jpeg",
		alt: "Dr. Hilary Scott-Row, Licensed Clinical and School Psychologist",
		width: 900,
		height: 900,
	},
} as const;

export const feesHeroIllustration = {
	chip: "Clear, transparent fees",
	src: "/illustrations/fees-watering.webp",
	alt: "Illustration of a watering can nurturing a potted plant blooming with a heart",
	width: 960,
	height: 1200,
} as const;

export const aboutHeroIllustration = {
	chip: "Kindness & clinical care",
	src: "/illustrations/about-umbrella.webp",
	alt: "Illustration of a caring adult holding an umbrella over a child wearing headphones in gentle rain",
	width: 960,
	height: 1200,
} as const;

export const homeStartCards = [
	{
		href: "/assessments/",
		title: "I want to understand how my child learns, thinks or feels",
		description:
			"An assessment gives you a clear picture of your child’s strengths and needs, along with practical recommendations for home and school.",
		linkText: "Explore assessments",
		image: {
			src: "/illustrations/assessments-mind-map.webp",
			alt: "Illustration of a child’s profile filled with symbols of learning, strengths and curiosity",
		},
	},
	{
		href: "/autism-assessment/",
		title: "I think my child may be autistic",
		description:
			"Find out how an autism assessment works, and what support looks like before and after a diagnosis.",
		linkText: "Explore autism services",
		image: {
			src: "/illustrations/autism-favourite-things.webp",
			alt: "Illustration of a child wearing headphones looking up at a starry sky filled with favourite things",
		},
	},
	{
		href: "/psychotherapy/",
		title: "My child, or our family, needs support now",
		description:
			"Therapy gives young people tools they can use and a place to be heard. Parent coaching gives you the same.",
		linkText: "Explore therapy",
		image: {
			src: "/illustrations/therapy-untangling.webp",
			alt: "Illustration of two people facing each other as tangled thoughts gently untangle into calm",
		},
	},
] as const;

export const homeSections = {
	assessments: {
		headingStrong: "Psychological assessments",
		headingMuted: ".",
		paragraphs: [
			"Parents usually get in touch because something doesn’t add up. A bright child dreads reading. A teen who used to love school can’t get started on anything. A teacher raises a question that nobody can quite answer.",
			"Dr. Hilary gets to know your child before drawing any conclusions. She listens to you, spends time with your child one on one and, with your consent, hears from the teachers and professionals who see them in other settings. You come away with a clear explanation, a written report and recommendations that people can put to use.",
			"Assessments are typically for ages 3 to 19.",
		],
		linkHref: "/assessments/",
		linkLabel: "See assessment types and fees",
	},
	therapy: {
		headingStrong: "Therapy for children,",
		headingMuted: " teens and parents.",
		paragraphs: [
			"Dr. Hilary works with young people who are dealing with anxiety, low mood, big emotions, attention difficulties, friendships, school stress and the strain of feeling different. She draws on several evidence-based approaches and shapes them around the child in front of her, adjusting as she learns what works.",
			"With younger children, most of the work happens through their parents. Parent coaching is available for families with children of any age.",
		],
		linkHref: "/psychotherapy/",
		linkLabel: "See how therapy works",
	},
	autism: {
		headingStrong: "Autism services",
		headingMuted: ".",
		paragraphs: [
			"Families come with different questions. Some are wondering about autism for the first time, and others have had a diagnosis for years and want support that respects who their child is. Dr. Hilary offers autism assessments, therapy for autistic children and teens, parent coaching and consultation with schools.",
		],
		linkHref: "/autism-assessment/",
		linkLabel: "See autism services",
	},
	fees: {
		headingStrong: "Fees and coverage",
		headingMuted: ".",
		paragraphs: [
			"All services are based on a rate of $275 per hour. Assessments range from $1,650 to $5,500, depending on what they need to cover.",
			"Psychological services are private and are not covered by OHIP. Many extended health plans include some coverage for services from a psychologist, and Ontario Autism Program core clinical funding can be used for eligible therapy.",
		],
		linkHref: "/fees/",
		linkLabel: "See all fees and coverage details",
	},
	visit: {
		headingStrong: "Visit Kind Psychology",
		headingMuted: ".",
		paragraphs: [
			"The office is at 347 Jane Street in Baby Point, in Toronto’s west end. It is a quiet, private suite inside a shared workspace. You share the building’s reception and waiting area with other tenants, while appointments, records and communication stay separate and confidential.",
			"Jane Station on Line 2 is the nearest subway stop, and there is street parking on Jane Street and nearby side streets. The building has a ramp at street level, and the office itself is up a few stairs. If stairs are a barrier, mention it when you book and Dr. Hilary can arrange a more accessible space.",
		],
		hours: ["Monday to Thursday, 9:30 am to 6:30 pm", "Friday, 9:30 am to 2:30 pm"],
	},
} as const;

export const homeParentFaq = [
	{
		question: "Is this typical for my child’s age, or should I be concerned?",
		answer:
			"Children develop at their own pace, and a rough patch doesn’t always point to something bigger. It is worth talking to someone when a worry has lasted a while, shows up in more than one place, or gets in the way of school, friendships, sleep or family life. You can bring that question to a free call, even if you are unsure it is serious enough.",
	},
	{
		question: "Am I doing something wrong?",
		answer:
			"Most parents who call have already tried a great deal, and many are carrying guilt they don’t need to carry. Children’s difficulties rarely have a single cause. Dr. Hilary looks at what your child needs and what you need to support them, without blame.",
	},
	{
		question: "How can I support how my child learns?",
		answer:
			"It helps to know how your child takes in, remembers and works with information. An assessment maps out what comes easily, what takes extra effort and why. You and the school can then choose strategies that suit your child.",
	},
	{
		question: "What does my child need from me?",
		answer:
			"The answer depends on your child, and it often changes as they grow. Parent coaching gives you time to look closely at the moments that are hardest, understand what may be driving them and practise responses that fit your family.",
	},
	{
		question: "Everything is a fight, and I am exhausted. Where do we begin?",
		answer:
			"Start with a call. Living on eggshells wears everyone down, including your child. You don’t need to know whether you want therapy, coaching or an assessment before you reach out, because working that out together is what the call is for.",
	},
] as const;

export const homeYouthFaqIntro =
	"Young people have questions of their own. If any of these sound like you, you are not the only one asking.";

export const homeYouthFaq = [
	{
		question: "Why do some things seem harder for me than for my friends?",
		answer:
			"Everyone’s brain has things it does easily and things it finds tiring. Finding out how yours works can explain a lot, and it can show you ways of doing things that take less out of you.",
	},
	{
		question: "What am I doing wrong? Why isn’t what I’m doing working?",
		answer:
			"You may be trying very hard with a strategy that doesn’t suit you. Dr. Hilary can help you work out what gets in the way and find something that fits you better.",
	},
	{
		question: "Why am I so anxious all the time?",
		answer:
			"Anxiety is your brain’s alarm system, and sometimes it goes off too often or too loudly. You can learn how it works and how to turn the volume down.",
	},
	{
		question: "How do I get my parents to listen?",
		answer:
			"It is hard to explain something when you feel misunderstood. Dr. Hilary can help you find the words, and she can help your parents hear them.",
	},
] as const;

export const homeGettingStartedSteps = [
	{
		title: "Book a free 15-minute call",
		summary:
			"You talk with Dr. Hilary directly, tell her what has been happening and ask anything you like.",
	},
	{
		title: "Decide if it feels right",
		summary:
			"You are under no obligation to book after the call. If another service would suit your family better, she will tell you.",
	},
	{
		title: "Complete the intake forms",
		summary:
			"These give you room to describe your concerns, your hopes and the support you are looking for.",
	},
	{
		title: "Come to your first appointment",
		summary:
			"Dr. Hilary has read your forms by then, so you can pick up from there.",
	},
] as const;

export const homeGettingStartedNote =
	"Dr. Hilary is currently accepting new assessment and therapy clients, and some after-school therapy times are still available.";

export const faqSectionHeading = {
	strong: "Common questions",
	muted: ".",
};

/* ---------------- ASSESSMENTS PAGE (/assessments/) ---------------- */

export const assessmentsPage = {
	seoH1: "Psychological assessments in Toronto",
	displayTitleStrong: "Psychological Assessments",
	displayTitleMuted: ".",
	byline: "Understand how your child thinks, learns and feels, and what to do next",
	lead: "A good assessment answers two questions: what is going on, and what can we do about it? Dr. Hilary Scott-Row assesses children and teens, typically from age 3 to 19, and turns the findings into recommendations your family and your child’s school can use.",
	availability: "Dr. Hilary is currently accepting new assessment clients.",
	whenCanHelp: {
		headingStrong: "When an assessment",
		headingMuted: " can help.",
		paragraphs: [
			"Families come for many reasons, and some of them are good news. You may be looking for answers about a struggle, or you may have a child whose abilities need more room. Parents often call when:",
		],
		list: [
			"reading, writing or math takes far more effort than it seems it should",
			"a teacher has raised a concern, or report cards keep repeating the same comment",
			"focus, organization or getting started is a daily battle",
			"friendships and social situations are confusing or draining",
			"worry, low mood or big reactions are getting in the way of school or home life",
			"a child seems exceptionally able, bored or out of step with classmates",
			"a teen has started asking why things feel harder for them than for other people",
		],
	},
	whatItTellsYou: {
		headingStrong: "What an assessment",
		headingMuted: " tells you.",
		paragraphs: [
			"An assessment looks at how your child takes in, understands, remembers, works with and shares information. Depending on your questions, it can also explore:",
		],
		list: [
			"thinking and reasoning",
			"reading, writing and math",
			"memory and processing",
			"attention and executive functioning, which covers skills like planning, organizing and getting started",
			"mood, anxiety and emotional wellbeing",
			"social communication and sensory differences",
			"everyday living skills",
		],
		afterList:
			"The results describe your child’s strengths as carefully as their needs. Every child deserves to understand how they learn and why, and knowing what already works gives everyone something to build on.",
	},
	howLongItTakes: {
		headingStrong: "How long it takes",
		headingMuted: ".",
		paragraphs: [
			"Intake to feedback takes about two months on average, and the written report follows two to four weeks later. Fall and spring are the busiest seasons. Timing also depends on your schedule and on how quickly schools return their questionnaires. If you are working toward a school deadline, mention it on your first call so Dr. Hilary can tell you what is realistic.",
		],
	},
	supportAfter: {
		headingStrong: "Support after",
		headingMuted: " the assessment.",
		paragraphs: [
			"You are not left alone with a report. Dr. Hilary is available for follow-up as you need it, whether that means clarifying a recommendation or helping a sibling understand a diagnosis. Further support can include:",
		],
		list: [
			"individual therapy for your child",
			"parent coaching",
			"meetings with your child’s school about accommodations, classroom strategies or educational planning",
			"consultation with other professionals involved in your child’s care",
			"help finding community services and government funding",
		],
		linkHref: "/psychotherapy/",
		linkLabel: "Explore therapy and parent coaching",
	},
	cta: {
		headingStrong: "Talk it through",
		headingMuted: " first.",
		body: "The first step is a free 15-minute conversation with Dr. Hilary. Bring your questions, including the ones you are not sure how to ask.",
		secondaryLinkHref: "/fees/",
		secondaryLinkLabel: "See assessment fees and coverage",
	},
} as const;

export interface AssessmentOffering {
	name: string;
	price: string;
	ageNote?: string;
	paragraphs: readonly string[];
	linkHref?: string;
	linkLabel?: string;
}

export const assessmentOfferings: readonly AssessmentOffering[] = [
	{
		name: "Psychoeducational assessment",
		price: "$4,125",
		ageNote: "For ages 6 to about 19",
		paragraphs: [
			"This assessment shows how your child learns. It looks at intellectual functioning, academic skills, memory, visual-motor skills and phonological processing, which is the ability to hear and work with the sounds in words. It can identify giftedness, an intellectual disability or a learning disability, including differences in reading (dyslexia), writing (dysgraphia) and math (dyscalculia).",
			"You learn how your child takes in and works with information, what helps them learn well, and what you and the school can each do to support them.",
		],
	},
	{
		name: "Comprehensive psychoeducational assessment with attention and mental health",
		price: "$4,675",
		ageNote: "For ages 6 to about 19",
		paragraphs: [
			"Attention, mood and learning affect each other. A child who can’t concentrate may be anxious, may have ADHD, may find reading very hard, or may be dealing with more than one of these at once. This option includes the full psychoeducational assessment and also looks at whether ADHD, anxiety, depression or another mental health concern is part of the picture.",
		],
	},
	{
		name: "Comprehensive psychoeducational assessment with attention, mental health and autism",
		price: "$5,500",
		ageNote: "For ages 6 to about 19",
		paragraphs: [
			"This is the broadest option. It includes everything above and adds an autism assessment, with a close look at social communication, sensory sensitivities, patterns of thinking and behaviour, and everyday adaptive skills. It suits families who have several questions and want to see how the answers fit together.",
		],
	},
	{
		name: "Autism assessment",
		price: "$3,025",
		paragraphs: [
			"This assessment focuses on whether your child is autistic. It includes a cognitive component and a look at the social, communication and practical skills your child uses every day.",
		],
		linkHref: "/autism-assessment/",
		linkLabel: "Read more about autism assessment",
	},
	{
		name: "Autism assessment with attention and mental health",
		price: "$3,575",
		paragraphs: [
			"Autism, ADHD and anxiety can look alike from the outside, and they can also occur together. This option adds attention, executive functioning and mental health to the autism assessment so that the recommendations reflect the whole child.",
		],
	},
	{
		name: "ADHD assessment with mental health",
		price: "$2,475",
		paragraphs: [
			"This assessment looks at attention, hyperactivity, impulsivity, emotional regulation and executive functioning. It also considers whether anxiety, low mood or another mental health concern could explain what you are seeing or add to it.",
		],
	},
	{
		name: "ADHD assessment",
		price: "$1,925",
		paragraphs: [
			"This is a focused option for young people whose mood and anxiety have already been assessed, where ADHD is the one question left to answer. Dr. Hilary can tell you on the call whether it is enough for your situation.",
		],
	},
	{
		name: "Giftedness assessment",
		price: "$1,650",
		paragraphs: [
			"This assessment looks at intellectual functioning, including your child’s intelligence quotient (IQ), to find out whether they meet the criteria for intellectual giftedness. Before you book, check which tests and scores your school or board accepts.",
		],
	},
	{
		name: "Giftedness assessment with academic testing",
		price: "$2,200",
		paragraphs: [
			"Some children are gifted and also have a learning disability, and each can hide the other. This option adds reading, writing and math testing to the giftedness assessment.",
		],
	},
	{
		name: "Mental health assessment",
		price: "$1,925",
		paragraphs: [
			"This assessment answers a specific question about anxiety, OCD, depression or another mental health concern. It usually takes place alongside therapy, where a clearer understanding helps guide treatment.",
		],
	},
];

export const assessmentSteps = [
	{
		title: "Free 15-minute call",
		duration: "Step 1",
		summary:
			"You speak with Dr. Hilary about what has been happening and what you hope to learn. She tells you which options could fit, and you can take your time deciding.",
	},
	{
		title: "Intake appointment",
		duration: "Step 2 · In person or online",
		summary:
			"Dr. Hilary asks about your concerns and your child’s early development, education, mental health and family history. She also explains what the assessment will and won’t cover. For younger children, parents usually attend alone. Teens typically come along with their parents. With your consent, she may then send questionnaires to teachers or other professionals who know your child well.",
	},
	{
		title: "Testing",
		duration: "Step 3 · 1 to 3 mornings at Jane Street",
		summary:
			"Your child meets with Dr. Hilary one on one for one to three sessions at the Jane Street office. Sessions usually take place in the morning, last about two and a half hours and are spread over different days. If your child does better with shorter visits, Dr. Hilary can suggest a schedule that suits them.",
	},
	{
		title: "Scoring, interpretation and writing",
		duration: "Step 4 · Behind the scenes",
		summary:
			"Much of the work happens when you are not in the room. Dr. Hilary reviews report cards and earlier assessments, speaks with teachers where needed, scores every measure, works through what the results mean together and writes a report specific to your child.",
	},
	{
		title: "Feedback session",
		duration: "Step 5 · In person or online",
		summary:
			"Dr. Hilary walks you through the results in plain language, including any diagnosis, what it means for daily life and what to do next. You have time to ask questions.",
	},
	{
		title: "Your written report",
		duration: "Step 6 · 2 to 4 weeks after feedback",
		summary:
			"You typically receive the formal report two to four weeks after the feedback session. It is yours to share with schools, doctors and other professionals as you choose.",
	},
	{
		title: "A session just for your child",
		duration: "Step 7 · At no extra cost",
		summary:
			"Young people deserve to hear about their own results in a way that makes sense to them. Once you have read the report, Dr. Hilary offers your child a shorter feedback session at no extra cost. It uses age-appropriate language and focuses on the high points.",
	},
] as const;

export const assessmentPathFooter =
	"Most assessments involve two to five appointments. Each one begins with an intake and ends with a feedback session, and the number of testing visits in between depends on what you want to find out.";

export const assessmentFaq = [
	{
		question: "What ages do you assess?",
		answer:
			"Assessments are typically for ages 3 to 19. Psychoeducational assessments start at age 6. If your child is outside this range, or you are an adult asking for yourself, contact Dr. Hilary directly to discuss options.",
	},
	{
		question: "Who carries out the assessment?",
		answer:
			"Dr. Hilary does. The psychologist you speak to on your first call is the same person who meets your child, interprets the results, makes any diagnosis and writes the report.",
	},
	{
		question: "Can testing be done online?",
		answer:
			"Testing appointments take place in person at the Toronto office. Intake and feedback sessions can be online.",
	},
	{
		question: "What should I tell my child before testing?",
		answer:
			"Keep it simple and honest. You could say that they are going to meet someone who helps kids figure out how their brain works, and that they will do some puzzles, questions and school-type activities. Let them know that nobody gets everything right and that there is no pass or fail.",
	},
	{
		question: "Does my child have to get a diagnosis?",
		answer:
			"No. Some assessments lead to a diagnosis and others don’t, and both outcomes are useful. Either way, you receive an explanation of your child’s strengths and needs, with recommendations to match.",
	},
	{
		question: "Will the school use the report?",
		answer:
			"The report can support conversations about accommodations, modifications and programming. Each school and board makes its own decisions. Dr. Hilary has experience working with various school boards and can help your child’s school put the recommendations into practice.",
	},
	{
		question: "Do you offer custody or parenting capacity assessments?",
		answer:
			"No. Kind Psychology does not offer assessments related to custody, access or family functioning.",
	},
] as const;

/* ---------------- AUTISM SERVICES PAGE (/autism-assessment/) ---------------- */

export const autismPage = {
	seoH1: "Autism assessment and support in Toronto",
	displayTitleStrong: "Autism Services",
	displayTitleMuted: ".",
	byline: "Neuro-affirming care for autistic children, teens and their families",
	lead: "Autism is a different way of experiencing the world, and support works best when it starts from respect for that difference. Dr. Hilary Scott-Row helps families find out whether their child is autistic, understand what it means for them and get support that fits.",
	whereverStarting: {
		headingStrong: "Wherever you are",
		headingMuted: " starting from.",
		paragraphs: [
			"You may have wondered about autism since your child was a toddler, or a teacher may have mentioned it last week. Your teen may have raised it themselves after reading about other people’s experiences. Perhaps you already have a diagnosis and nobody has explained what to do with it. All of these are good reasons to get in touch.",
		],
	},
	whatYouMightNotice: {
		headingStrong: "What you might",
		headingMuted: " be noticing.",
		paragraphs: [
			"Autism looks different from one person to the next. Some families notice that their child:",
		],
		list: [
			"finds conversations, group play or unspoken social rules confusing or tiring",
			"has deep, absorbing interests and a remarkable memory for detail",
			"is very sensitive to sounds, lights, clothing or food textures, or seeks out certain sensations",
			"relies on routine and finds sudden changes very hard",
			"holds everything together at school and falls apart at home",
			"has been described as shy, rigid, sensitive or quirky, and none of those words quite explains it",
		],
		afterParagraphs: [
			"Some children, and many girls, learn to hide these differences by copying the people around them. This is often called masking. It can delay recognition for years, and it can be exhausting.",
			"None of these signs means a child is autistic on its own. An assessment looks at the full pattern, including other explanations.",
		],
	},
	autismAssessment: {
		headingStrong: "Autism assessment",
		headingMuted: ".",
		paragraphs: [
			"Dr. Hilary has formal training, supervision and clinical reliability in two established autism assessment measures. The Autism Diagnostic Observation Schedule, Second Edition (ADOS-2) uses structured activities and conversation to see how your child communicates and interacts. The Autism Diagnostic Interview, Revised (ADI-R) is a detailed interview with parents about development and behaviour.",
			"The assessment also covers intellectual functioning and the social, communication and practical skills your child uses in daily life. Three options are available:",
		],
		list: [
			"Autism assessment, $3,025",
			"Autism assessment with attention and mental health, $3,575, for families who also wonder about ADHD, anxiety or low mood",
			"Comprehensive psychoeducational assessment with attention, mental health and autism, $5,500, for families who also have questions about learning",
		],
		linkHref: "/assessments/#assessment-path",
		linkLabel: "See how an assessment works, step by step",
	},
	whatChildCanExpect: {
		headingStrong: "What your child",
		headingMuted: " can expect.",
		paragraphs: [
			"Testing takes place one on one with Dr. Hilary in a quiet, private office. She takes time to build rapport, and she adjusts the length and pace of sessions to suit your child. Let her know ahead of time about sensory needs, communication preferences, favourite topics or anything that helps your child feel at ease.",
		],
	},
	afterAssessment: {
		headingStrong: "After the assessment",
		headingMuted: ".",
		paragraphs: [
			"A diagnosis can bring relief, sadness, recognition or a mixture of all three. Dr. Hilary gives you time to take it in and ask questions, and she explains what it means for home, school and the years ahead. She also offers your child their own feedback session, in language that suits their age, so they can begin to understand themselves with kindness.",
			"If your child is not autistic, you still receive an explanation of what the assessment found and what to do next.",
		],
	},
	therapyForAutisticYouth: {
		headingStrong: "Therapy for autistic",
		headingMuted: " children and teens.",
		paragraphs: [
			"Therapy does not try to make a child seem less autistic. It supports the things your child finds hard and wants help with, such as anxiety, overwhelm, friendships, change, self-esteem or making sense of a diagnosis. Dr. Hilary draws on evidence-based approaches and adapts them to how your child thinks and communicates.",
		],
		linkHref: "/psychotherapy/",
		linkLabel: "Learn more about therapy",
	},
	parentsAndSchools: {
		headingStrong: "Support for parents",
		headingMuted: " and schools.",
		paragraphs: [
			"Parent coaching helps you understand what sits behind a meltdown, a shutdown or a refusal to go to school, and plan for the moments that are hardest. You also get somewhere to talk about how all of this is for you.",
			"Dr. Hilary can work with your child’s school on classroom strategies, accommodations and educational planning, so that the adults around your child are working from the same understanding.",
		],
	},
	cta: {
		headingStrong: "Talk to Dr. Hilary",
		headingMuted: ".",
		body: "You don’t need to be certain before you call. A free 15-minute conversation is a good place to say what you have noticed and ask what might help.",
	},
} as const;

export const autismFaq = [
	{
		question: "Do we need a referral?",
		answer:
			"You can contact Kind Psychology directly. If you plan to claim through insurance, check whether your plan asks for a doctor’s note first.",
	},
	{
		question: "How young can you assess for autism?",
		answer:
			"Assessments typically start at age 3. If your child is younger, contact Dr. Hilary and she can talk through your options.",
	},
	{
		question: "Could it be ADHD, anxiety or something else?",
		answer:
			"It could, and more than one can be true. ADHD and anxiety share some features with autism and often occur alongside it. If that question is on your mind, Dr. Hilary may suggest the assessment that includes attention and mental health.",
	},
	{
		question: "Do we need a diagnosis to start therapy?",
		answer: "No. Therapy and parent coaching can begin with the concerns you have today.",
	},
	{
		question: "How do I talk to my child about autism?",
		answer:
			"Many families start with things their child already knows about themselves, such as what they love, what feels too loud and what takes a lot of energy. Dr. Hilary can help you find words that suit your child’s age and personality.",
	},
] as const;

/* ---------------- THERAPY PAGE (/psychotherapy/) ---------------- */

export const therapyPage = {
	seoH1: "Child and teen therapy in Toronto",
	displayTitleStrong: "Psychological Treatment",
	displayTitleMuted: ".",
	byline: "Psychological treatment that starts where your child is",
	lead: "Dr. Hilary Scott-Row offers therapy for children and teens, and coaching for the parents who love them. Sessions take place in person in Toronto or online anywhere in Ontario.",
	availability:
		"Dr. Hilary is currently accepting new therapy clients, and some after-school times are still available.",
	wholeChild: {
		headingStrong: "Psychological treatment",
		headingMuted: " for the whole child.",
		paragraphs: [
			"A child is more than the problem that brought them in. Dr. Hilary takes time to learn what they care about, what they are good at, what wears them out and what is going on around them. That understanding shapes everything that follows.",
			"She doesn’t fit young people into one method or one label. She starts with what the research supports, pays attention to how your child responds and changes direction when something isn’t working.",
		],
	},
	whoFor: [
		{
			label: "School-aged children and teens",
			text: "Individual therapy tends to suit school-aged children and older. Sessions give them a private, comfortable place to talk, practise new skills and feel understood. Dr. Hilary sees young people up to about age 19. If you are 18 or older, book a call and she can discuss whether this is the right fit.",
		},
		{
			label: "Younger children, about 3 to 7",
			text: "Young children learn to manage big feelings through the adults closest to them, so most of the work at this age happens with you. Dr. Hilary helps you understand what your child is communicating and how to respond in ways that help them feel safe and capable.",
		},
		{
			label: "Parents",
			text: "Parent coaching is available whatever your child’s age, and your child doesn’t need to be in therapy for you to use it. You can work through a specific problem, such as bedtime, school refusal or constant arguments, or look at the bigger patterns that leave everyone worn out.",
		},
	],
	whatWeWorkOn: {
		headingStrong: "What we can work on",
		headingMuted: " together.",
		paragraphs: [],
		list: [
			"worry, panic and fears",
			"low mood and loss of interest",
			"big emotions, outbursts and shutdowns",
			"attention, organization and motivation",
			"friendships, conflict and feeling left out",
			"school stress and avoidance",
			"self-esteem and harsh self-talk",
			"understanding a diagnosis such as ADHD, autism or a learning disability",
			"tension at home that has everyone walking on eggshells",
		],
		afterList: "If you don’t see your concern here, ask about it on your call.",
	},
	approachesIntro:
		"All of these approaches are evidence-based. Dr. Hilary often combines them, depending on what your child needs.",
	approaches: [
		{
			label: "Cognitive behavioural therapy (CBT)",
			text: "CBT looks at how thoughts, feelings and actions affect each other. Your child learns to notice unhelpful patterns and try out new ones, often in small, manageable steps.",
		},
		{
			label: "Dialectical behaviour therapy skills (DBT-informed)",
			text: "These skills help with emotions that arrive fast and feel enormous. Young people practise calming their bodies, getting through difficult moments and asking for what they need.",
		},
		{
			label: "Acceptance and commitment therapy (ACT)",
			text: "ACT helps young people make room for hard thoughts and feelings without letting them run the day. It also helps them act on what matters to them, even when they feel nervous.",
		},
		{
			label: "Emotion-focused family therapy (EFFT)",
			text: "EFFT supports parents in responding to strong emotions with confidence. You learn ways to validate your child’s feelings, set limits and repair things after a difficult moment.",
		},
	],
	whatSessionsLookLike: {
		headingStrong: "What sessions",
		headingMuted: " look like.",
		paragraphs: [
			"Standard sessions are 50 minutes. Shorter 30-minute sessions are available for parent check-ins and for established clients who are winding down their therapy. If you are unsure which to choose, Dr. Hilary can recommend one.",
			"You can meet in the office, online or in a mix of both. Some young people open up more easily from their own room, and others like having a separate place to go.",
			"Parents are an important part of the process. Dr. Hilary talks with you and your child at the start about how you will stay involved and how your child’s privacy will be respected.",
		],
	},
	workingWithSchool: {
		headingStrong: "Working with your",
		headingMuted: " child’s school.",
		paragraphs: [
			"Progress in the therapy room needs to hold up in the classroom too. With your consent, Dr. Hilary can speak with teachers and school staff about strategies, accommodations and planning.",
		],
	},
	crisis: {
		headingStrong: "If you need help",
		headingMuted: " right away.",
		paragraphs: [
			"Kind Psychology is not a crisis service. If someone is in immediate danger, call 9-1-1 or go to the nearest emergency department. You can call or text 9-8-8, the Suicide Crisis Helpline, at any time. Young people can also reach Kids Help Phone at 1-800-668-6868 or by texting CONNECT to 686868.",
		],
	},
	cta: {
		headingStrong: "Take the first step",
		headingMuted: ".",
		body: "A free 15-minute call lets you meet Dr. Hilary, describe what is going on and get a sense of whether she is the right person for your family.",
		secondaryLinkHref: "/fees/",
		secondaryLinkLabel: "See therapy fees and coverage",
	},
} as const;

export const therapyFaq = [
	{
		question: "How do I know if my child needs therapy?",
		answer:
			"Consider reaching out if a difficulty has gone on for a while, is getting stronger or is stopping your child from doing things they used to enjoy. You don’t need to wait for a crisis. If you are unsure, a free call can help you decide.",
	},
	{
		question: "Do we need an assessment or a diagnosis first?",
		answer:
			"No. Many families start with therapy. If a question comes up later that an assessment could answer, Dr. Hilary will talk to you about it. She may also suggest an assessment as a way to guide treatment.",
	},
	{
		question: "What if my child doesn’t want to come?",
		answer:
			"This is common, and it can help to frame the first visit as a chance to meet Dr. Hilary and see what they think. If your child isn’t ready, parent coaching gives you a way to begin without them.",
	},
	{
		question: "How many sessions will we need?",
		answer:
			"It depends on your child’s goals and how things go. Dr. Hilary reviews progress with you along the way so that you know what you are working toward.",
	},
	{
		question: "Do you offer therapy online?",
		answer: "Yes. Therapy and parent sessions are available online to families anywhere in Ontario.",
	},
] as const;

/* ---------------- FEES PAGE (/fees/) ---------------- */

export const feesPage = {
	seoH1: "Psychological assessment and therapy fees",
	displayTitleStrong: "Fees and coverage",
	displayTitleMuted: ".",
	byline: "Clear pricing, so you can plan before you book",
	lead: "All services at Kind Psychology are based on a rate of $275 per hour. Assessments range from $1,650 for one focused question to $5,500 for a full picture of your child’s learning, attention, mental health and development.",
	assessmentTable: [
		{ name: "Psychoeducational assessment", fee: "$4,125" },
		{
			name: "Comprehensive psychoeducational assessment with attention and mental health",
			fee: "$4,675",
		},
		{
			name: "Comprehensive psychoeducational assessment with attention, mental health and autism",
			fee: "$5,500",
		},
		{ name: "Autism assessment", fee: "$3,025" },
		{ name: "Autism assessment with attention and mental health", fee: "$3,575" },
		{ name: "ADHD assessment", fee: "$1,925" },
		{ name: "ADHD assessment with mental health", fee: "$2,475" },
		{ name: "Giftedness assessment", fee: "$1,650" },
		{ name: "Giftedness assessment with academic testing", fee: "$2,200" },
		{ name: "Mental health assessment", fee: "$1,925" },
	],
	whatFeeIncludes: [
		"the intake appointment",
		"all testing sessions with Dr. Hilary",
		"review of report cards, earlier assessments and notes from other professionals",
		"questionnaires for parents and teachers, and conversations with teachers where needed",
		"scoring, interpretation and any diagnosis",
		"a feedback session for you",
		"a shorter feedback session for your child, at no extra cost",
		"a formal written report that you can share with schools, healthcare providers and community organizations",
	],
	whatFeeIncludesNote:
		"The hours you spend in the office are only part of an assessment. A large share of the work is reviewing your child’s history, scoring and interpreting results, and writing a report that is specific to them. The fee covers that time, and billing is spread across your appointments.",
	therapyTable: [
		{ name: "Standard therapy or parent coaching session, 50 minutes", fee: "$275" },
		{ name: "Half session, 30 minutes", fee: "$137.50" },
	],
	therapyTableNote:
		"Half sessions work well for brief check-ins and booster sessions, when appropriate.",
	insuranceParagraphs: [
		"Psychological services are private and are not covered by OHIP. Many extended health plans, including workplace benefits, cover some or all of the cost of services from a psychologist.",
		"Kind Psychology does not bill insurers directly. You pay at the time of your appointment, receive a receipt by email and submit it to your insurer.",
	],
	questionsForInsurer: [
		"Does my plan cover services from a registered psychologist?",
		"Does it cover psychological assessments as well as therapy?",
		"What is the yearly maximum, and is it per person or per family?",
		"Is there a limit per visit or per hour?",
		"Do I need a doctor’s referral?",
	],
	receiptIntro:
		"This matters if each family member has their own coverage maximum. Receipts reflect who attends the appointment.",
	receiptTable: [
		{ appointment: "Individual session with your child", billedUnder: "Your child" },
		{ appointment: "Parent session", billedUnder: "One or both parents" },
		{
			appointment: "Child’s session that includes time with a parent",
			billedUnder: "Your child, one or both parents, or a combination",
		},
		{
			appointment: "Assessment intake and feedback",
			billedUnder: "Your child, one or both parents, or a combination",
		},
		{ appointment: "Assessment testing", billedUnder: "Your child only" },
	],
	receiptNote: "Plans differ, so confirm with your insurer before you book.",
	oap: {
		headingStrong: "Ontario Autism Program",
		headingMuted: " funding.",
		paragraphs: [
			"If your family receives core clinical services funding through the Ontario Autism Program (OAP), you can use it toward eligible therapy with a psychologist. The program does not cover diagnostic or psychoeducational assessments. Check with your care coordinator if you are unsure what your funding includes.",
		],
		linkHref: "/autism-assessment/",
		linkLabel: "Learn about autism services",
	},
	payment: {
		headingStrong: "Payment",
		headingMuted: ".",
		paragraphs: [
			"Kind Psychology accepts contactless credit card payments. Your receipt arrives by email as soon as the payment goes through.",
		],
	},
	cancellations: {
		headingStrong: "Changes and cancellations",
		headingMuted: ".",
		paragraphs: [
			"Your appointment time is reserved just for you. If you need to change or cancel, please give at least 48 hours’ notice so the time can go to another family. A late cancellation or missed appointment may result in a fee charged to your card on file.",
		],
	},
	cta: {
		headingStrong: "Questions about fees",
		headingMuted: "?",
		body: "Bring them to your free 15-minute call. Dr. Hilary can tell you which service makes sense and what it will cost before you commit to anything.",
	},
} as const;

/* ---------------- ABOUT PAGE (/about/) ---------------- */

export const aboutPage = {
	seoH1: "Dr. Hilary Scott-Row, Clinical and School Psychologist",
	displayTitleStrong: "Dr. Hilary Scott-Row",
	displayTitleMuted: ", C.Psych.",
	byline: "Warm, thorough care for young people and the families behind them",
	introParagraphs: [
		"Dr. Hilary believes that children do better when they feel understood, and so do their parents. She founded Kind Psychology to offer careful, evidence-based assessment and therapy in a place where families can exhale.",
		"She works with children and teens of all kinds, and has a particular passion for supporting neurodivergent young people and their parents.",
	],
	howSheWorks: [
		{
			label: "She gets to know the whole child",
			text: "Test scores and symptoms tell part of a story. Dr. Hilary also wants to know what makes your child laugh, what they could talk about for hours and what a hard day looks like. She builds rapport first, because children show more of themselves when they feel comfortable.",
		},
		{
			label: "She is thorough, and she explains things clearly",
			text: "Dr. Hilary is careful from the first conversation to the final report. She brings together information from home, school and other professionals, then explains what it means in language you can use.",
		},
		{
			label: "She stays flexible",
			text: "Young people change, and so do their needs. Dr. Hilary meets families where they are and adjusts her approach as she learns more.",
		},
		{
			label: "She stays involved",
			text: "Families often have the most questions once an assessment is over. Dr. Hilary helps with what comes next, including school planning, healthcare, community services and funding.",
		},
	],
	experience: {
		headingStrong: "Experience",
		headingMuted: ".",
		paragraphs: [
			"Dr. Hilary has worked in private practices, healthcare settings and a variety of school systems. She has seen how the same child can look very different in a classroom, in a clinic and at the kitchen table, and she takes each of those settings into account.",
			"Her work includes:",
		],
		list: [
			"psychological assessment for children and teens",
			"individual therapy",
			"parent coaching and support",
			"consultation with schools, community organizations and other professionals",
		],
	},
	training: {
		headingStrong: "Training and approach",
		headingMuted: ".",
		paragraphs: [
			"In therapy, Dr. Hilary draws mainly on cognitive behavioural therapy (CBT), dialectical behaviour therapy skills (DBT-informed), acceptance and commitment therapy (ACT) and emotion-focused family therapy (EFFT).",
			"In autism assessment, she has formal training, supervision and clinical reliability in the Autism Diagnostic Observation Schedule, Second Edition (ADOS-2) and the Autism Diagnostic Interview, Revised (ADI-R).",
		],
	},
	whyKind: {
		headingStrong: "Why the name",
		headingMuted: " Kind Psychology.",
		paragraphs: [
			"Kindness shapes how Dr. Hilary listens, how she explains results and how she talks to a nervous eight-year-old on testing day. It is even in the phone number: (647) 961-KIND.",
		],
	},
	privacy: {
		headingStrong: "Your family’s privacy",
		headingMuted: ".",
		paragraphs: [
			"You are trusting Dr. Hilary with personal information about your child, and she takes that responsibility seriously. Clinical records and communication are kept separate and confidential, and information is shared with schools or other professionals with your consent, except where the law requires otherwise.",
		],
		linkHref: "/privacy/",
		linkLabel: "Read the privacy policy",
	},
	cta: {
		headingStrong: "Say hello",
		headingMuted: ".",
		body: "The right fit matters, and a conversation is the easiest way to find out. Book a free 15-minute call to meet Dr. Hilary, ask questions and talk about what your family needs.",
	},
} as const;

export const meetProviderHeading = {
	strong: "Meet Dr. Hilary",
	muted: ".",
};

export const meetProviderHome = {
	paragraphs: [
		"Dr. Hilary Scott-Row is a Clinical and School Psychologist registered with the College of Psychologists and Behaviour Analysts of Ontario. She has worked in private practice, healthcare and education, so she knows the different worlds a child moves through in a week and how differently they can show up in each one.",
		"Families can expect warmth, patience and careful work. Her goal is for you to leave with clarity, a direction and a deeper understanding of your child.",
	],
	linkLabel: "More about Dr. Hilary",
} as const;

/* ---------------- CONTACT & FOOTER ---------------- */

export const contactPageTitle = {
	seoH1: "Contact Kind Psychology in Toronto",
	strong: "Book a free 15-minute call",
	muted: ".",
};

export const footerTagline =
	"Kind Psychology · Toronto & Virtual Ontario-wide · Psychological assessments, autism services & therapy";

export const contact = {
	lead: "Start with a free 15-minute phone call with Dr. Hilary to talk through what has been happening, ask any questions and see whether Kind Psychology is the right fit.",
	hours: "Monday to Thursday, 9:30 am to 6:30 pm · Friday, 9:30 am to 2:30 pm",
	location:
		"The office is at 347 Jane Street in Baby Point, in Toronto’s west end. It is a quiet, private suite inside a shared workspace. You share the building’s reception and waiting area with other tenants, while appointments, records and communication stay separate and confidential.",
	transitParking:
		"Jane Station on Line 2 is the nearest subway stop, and there is street parking on Jane Street and nearby side streets.",
	accessibility:
		"The building has a ramp at street level, and the office itself is up a few stairs. If stairs are a barrier, mention it when you book and Dr. Hilary can arrange a more accessible space.",
	format:
		"Testing appointments take place in person at the Jane Street office. Intake interviews, feedback sessions, therapy and parent coaching can take place in person or online anywhere in Ontario.",
	crisis:
		"Kind Psychology is not a crisis service. If someone is in immediate danger, call 9-1-1 or go to the nearest emergency department. You can call or text 9-8-8, the Suicide Crisis Helpline, at any time, or reach Kids Help Phone at 1-800-668-6868 (text CONNECT to 686868).",
	formUnavailable:
		"The online form is temporarily unavailable on this preview. Please call (647) 961-KIND (5463) or email dr.hilary@kindpsychology.ca to book a free 15-minute call.",
	agePlaceholder: "Child or teen’s age (typically 3–19)",
	thankYou:
		"Thank you for reaching out. Dr. Hilary will follow up during clinic hours (Monday to Friday) to arrange your free 15-minute call.",
};
