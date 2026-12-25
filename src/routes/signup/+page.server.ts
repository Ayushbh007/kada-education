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
		const full_name = String(formData.get('full_name') ?? '').trim();
		const email = String(formData.get('email') ?? '').trim();
		const phone = String(formData.get('phone') ?? '').trim();
		const password = String(formData.get('password') ?? '');
		const confirm_password = String(formData.get('confirm_password') ?? '');
		const redirectTo = safeRedirectPath(String(formData.get('redirectTo') ?? ''));

		const values = { full_name, email, phone };

		if (!full_name || !email || !phone || !password || !confirm_password) {
			return fail(400, { error: 'Please fill in all required fields.', ...values });
		}
		if (password.length < 8) {
			return fail(400, { error: 'Password must be at least 8 characters long.', ...values });
		}
		if (password !== confirm_password) {
			return fail(400, { error: 'Passwords do not match.', ...values });
		}

		let res: Response;
		try {
			res = await fetch(`${getAuthApiUrl()}/auth/register`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					...forwardClientMeta(request)
				},
				body: JSON.stringify({ full_name, email, phone, password, confirm_password })
			});
		} catch {
			return fail(503, {
				error: 'Unable to reach the authentication server. Please try again shortly.',
				...values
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
				error: extractApiError(payload, 'Could not create your account. Please check your details.'),
				...values
			});
		}

		const token = (payload as { access_token?: string } | null)?.access_token;
		if (!token) {
			return fail(502, {
				error: 'Registration response was incomplete. Please try logging in.',
				...values
			});
		}

		setSessionCookie(cookies, token);
		throw redirect(303, redirectTo);
	}
};
