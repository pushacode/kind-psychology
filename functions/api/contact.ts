interface Env {
	TURNSTILE_SECRET: string;
	TURNSTILE_HOSTNAMES?: string;
	RESEND_API_KEY: string;
	CONTACT_TO_EMAIL: string;
	RESEND_FROM_EMAIL: string;
}

type PagesContext = {
	request: Request;
	env: Env;
};

const MAX_ENQUIRY_LENGTH = 500;

const HEAR_ABOUT_LABELS: Record<string, string> = {
	google: "Google search",
	ai_assistant: "AI assistant (e.g. ChatGPT, Perplexity, Gemini)",
	word_of_mouth: "Word of mouth",
	social_media: "Social media",
	professional_referral: "Healthcare or professional referral",
	insurance_benefits: "Insurance or benefits program",
	print: "Flyer, poster, or print",
	event: "Community event or talk",
	other: "Other",
};

function json(data: unknown, status = 200): Response {
	return new Response(JSON.stringify(data), {
		status,
		headers: { "Content-Type": "application/json" },
	});
}

export const onRequestPost = async ({
	request,
	env,
}: PagesContext): Promise<Response> => {
	const secFetchSite = request.headers.get("Sec-Fetch-Site");
	if (
		secFetchSite &&
		secFetchSite !== "same-origin" &&
		secFetchSite !== "none"
	) {
		return json({ error: "Forbidden" }, 403);
	}

	const form = await request.formData();
	const token = form.get("cf-turnstile-response");
	if (typeof token !== "string" || !token) {
		return json({ error: "Turnstile required" }, 400);
	}

	const hostnames = new Set(
		(
			env.TURNSTILE_HOSTNAMES ??
			"kindpsychology.ca,www.kindpsychology.ca"
		)
			.split(",")
			.map((h) => h.trim())
			.filter(Boolean),
	);

	const ip = request.headers.get("CF-Connecting-IP") ?? "";
	const verifyRes = await fetch(
		"https://challenges.cloudflare.com/turnstile/v0/siteverify",
		{
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: new URLSearchParams({
				secret: env.TURNSTILE_SECRET,
				response: token,
				remoteip: ip,
			}),
		},
	);
	const verify = (await verifyRes.json()) as {
		success?: boolean;
		action?: string;
		hostname?: string;
	};

	if (
		!verifyRes.ok ||
		!verify.success ||
		verify.action !== "contact" ||
		!verify.hostname ||
		!hostnames.has(verify.hostname)
	) {
		return json({ error: "Verification failed" }, 403);
	}

	const name = String(form.get("name") ?? "").trim();
	const email = String(form.get("email") ?? "").trim();
	const phone = String(form.get("phone") ?? "").trim();
	const enquiry = String(form.get("enquiry") ?? "").trim();
	const hearAbout = String(form.get("hear_about") ?? "").trim();

	if (!name || !email || !phone || !enquiry || !hearAbout) {
		return json({ error: "All fields are required" }, 400);
	}
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		return json({ error: "Invalid email" }, 400);
	}
	if (enquiry.length > MAX_ENQUIRY_LENGTH) {
		return json({ error: "Enquiry is too long" }, 400);
	}
	if (!HEAR_ABOUT_LABELS[hearAbout]) {
		return json({ error: "Invalid selection" }, 400);
	}

	const hearAboutLabel = HEAR_ABOUT_LABELS[hearAbout];

	const resendRes = await fetch("https://api.resend.com/emails", {
		method: "POST",
		headers: {
			Authorization: `Bearer ${env.RESEND_API_KEY}`,
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			from: env.RESEND_FROM_EMAIL,
			to: [env.CONTACT_TO_EMAIL],
			reply_to: email,
			subject: `Clinic enquiry: ${name}`,
			text: [
				`Name: ${name}`,
				`Email: ${email}`,
				`Phone: ${phone}`,
				`How they heard about us: ${hearAboutLabel}`,
				"",
				"Enquiry:",
				enquiry,
			].join("\n"),
		}),
	});

	if (!resendRes.ok) {
		return json({ error: "Could not send message" }, 502);
	}

	return json({ ok: true });
};
