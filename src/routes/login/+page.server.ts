import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import {
	extractApiError,
	forwardClientMeta,
	getAuthApiUrl,
	safeRedirectPath,
	setSessionCookie
} from '$lib/server/auth';

export const load: PageServerLoad = async ({ locals, url }) => {
	const redirectTo = safeRedirectPath(url.searchParams.get('redirectTo'));
	if (locals.user) {
		throw redirect(303, redirectTo);
	}
	return { redirectTo };
};

export const actions: Actions = {
	default: async ({ request, cookies, fetch }) => {
		const formData = await request.formData();
		const identifier = String(formData.get('identifier') ?? '').trim();
		const password = String(formData.get('password') ?? '');
		const redirectTo = safeRedirectPath(String(formData.get('redirectTo') ?? ''));

		if (!identifier || !password) {
			return fail(400, {
				error: 'Please enter your email or phone number and password.',
				identifier
			});
		}

		let res: Response;
		try {
			res = await fetch(`${getAuthApiUrl()}/auth/login`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					...forwardClientMeta(request)
				},
				body: JSON.stringify({ identifier, password })
			});
		} catch {
			return fail(503, {
				error: 'Unable to reach the authentication server. Please try again shortly.',
				identifier
			});
		}

		let payload: unknown = null;
		try {
			payload = await res.json();
		} catch {
			payload = null;
		}

		if (!res.ok) {
			return fail(res.status, {
				error: extractApiError(payload, 'Invalid email/phone or password.'),
				identifier
			});
		}

		const token = (payload as { access_token?: string } | null)?.access_token;
		if (!token) {
			return fail(502, {
				error: 'Authentication response was incomplete. Please try again.',
				identifier
			});
		}

		setSessionCookie(cookies, token);
		throw redirect(303, redirectTo);
	}
};
