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
const DEFAULT_HOSTNAMES =
	"kindpsychology.ca,www.kindpsychology.ca,staging.kind-psychology.pages.dev";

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

function wantsHtmlResponse(request: Request): boolean {
	const dest = request.headers.get("Sec-Fetch-Dest");
	if (dest === "document") return true;
	const accept = request.headers.get("Accept") ?? "";
	return accept.includes("text/html") && !accept.includes("application/json");
}

function htmlPage(title: string, body: string, status = 400): Response {
	return new Response(
		`<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title></head><body style="font-family:system-ui,sans-serif;max-width:32rem;margin:2rem auto;padding:0 1rem;line-height:1.5"><h1>${title}</h1>${body}<p style="margin-top:1.5rem"><a href="/contact/">Back to contact</a></p></body></html>`,
		{
			status,
			headers: { "Content-Type": "text/html; charset=utf-8" },
		},
	);
}

function respondError(
	request: Request,
	message: string,
	status: number,
): Response {
	if (wantsHtmlResponse(request)) {
		return htmlPage("Message not sent", `<p>${message}</p>`, status);
	}
	return json({ error: message }, status);
}

function respondSuccess(request: Request): Response {
	if (wantsHtmlResponse(request)) {
		return new Response(null, {
			status: 303,
			headers: { Location: "/contact/thank-you/" },
		});
	}
	return json({ ok: true });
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
		return respondError(request, "Forbidden", 403);
	}

	const form = await request.formData();

	if (String(form.get("website") ?? "").trim()) {
		return respondSuccess(request);
	}

	const token = form.get("cf-turnstile-response");
	if (typeof token !== "string" || !token) {
		return respondError(request, "Verification required. Please try again.", 400);
	}

	const hostnames = new Set(
		(env.TURNSTILE_HOSTNAMES ?? DEFAULT_HOSTNAMES)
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
		(verify.action && verify.action !== "contact") ||
		!verify.hostname ||
		!hostnames.has(verify.hostname)
	) {
		return respondError(request, "Verification failed. Please try again.", 403);
	}

	const formVersion = String(form.get("form_version") ?? "coming_soon").trim();
	const name = String(form.get("name") ?? "").trim();
	const email = String(form.get("email") ?? "").trim();
	const phone = String(form.get("phone") ?? "").trim();
	const enquiry = String(form.get("enquiry") ?? "").trim();
	const hearAbout = String(form.get("hear_about") ?? "").trim();
	const childAge = String(form.get("child_age") ?? "").trim();

	let emailBody: string;
	let subject: string;

	if (formVersion === "full_site") {
		if (!name || !childAge) {
			return respondError(request, "Name and child's age are required.", 400);
		}
		if (!email && !phone) {
			return respondError(
				request,
				"Please provide an email or phone number.",
				400,
			);
		}
		if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			return respondError(request, "Invalid email address.", 400);
		}
		if (enquiry.length > MAX_ENQUIRY_LENGTH) {
			return respondError(request, "Message is too long.", 400);
		}

		subject = `Clinic contact: ${name}`;
		emailBody = [
			`Parent/guardian: ${name}`,
			`Child's age: ${childAge}`,
			`Email: ${email || "—"}`,
			`Phone: ${phone || "—"}`,
			"",
			enquiry ? `Message:\n${enquiry}` : "(No optional message provided)",
		].join("\n");
	} else {
		if (!name || !email || !phone || !enquiry || !hearAbout) {
			return respondError(request, "All fields are required.", 400);
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			return respondError(request, "Invalid email address.", 400);
		}
		if (enquiry.length > MAX_ENQUIRY_LENGTH) {
			return respondError(request, "Enquiry is too long.", 400);
		}
		if (!HEAR_ABOUT_LABELS[hearAbout]) {
			return respondError(request, "Invalid selection.", 400);
		}

		const hearAboutLabel = HEAR_ABOUT_LABELS[hearAbout];
		subject = `Clinic enquiry: ${name}`;
		emailBody = [
			`Name: ${name}`,
			`Email: ${email}`,
			`Phone: ${phone}`,
			`How they heard about us: ${hearAboutLabel}`,
			"",
			"Enquiry:",
			enquiry,
		].join("\n");
	}

	const resendRes = await fetch("https://api.resend.com/emails", {
		method: "POST",
		headers: {
			Authorization: `Bearer ${env.RESEND_API_KEY}`,
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			from: env.RESEND_FROM_EMAIL,
			to: [env.CONTACT_TO_EMAIL],
			...(email ? { reply_to: email } : {}),
			subject,
			text: emailBody,
		}),
	});

	if (!resendRes.ok) {
		return respondError(
			request,
			"Could not send your message. Please try again later.",
			502,
		);
	}

	return respondSuccess(request);
};