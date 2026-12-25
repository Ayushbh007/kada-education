import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import {
	extractApiError,
	forwardClientMeta,
	getAuthApiUrl,
	safeRedirectPath,
	setSessionCookie
} from '$lib/server/auth';
import {
	validateEmail,
	validateFullName,
	validatePassword,
	validatePhone
} from '$lib/validation';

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
		const fieldErrors: Record<string, string> = {};

		const nameError = validateFullName(full_name);
		if (nameError) fieldErrors.full_name = nameError;

		const emailError = validateEmail(email);
		if (emailError) fieldErrors.email = emailError;

		const phoneError = validatePhone(phone);
		if (phoneError) fieldErrors.phone = phoneError;

		const passwordError = validatePassword(password);
		if (passwordError) fieldErrors.password = passwordError;

		if (!confirm_password) {
			fieldErrors.confirm_password = 'Please confirm your password.';
		} else if (password !== confirm_password) {
			fieldErrors.confirm_password = 'Passwords do not match.';
		}

		const firstError = Object.values(fieldErrors)[0];
		if (firstError) {
			return fail(400, { error: firstError, fieldErrors, ...values });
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
				fieldErrors: {} as Record<string, string>,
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
				error: extractApiError(
					payload,
					'Could not create your account. Please check your details.'
				),
				fieldErrors: {} as Record<string, string>,
				...values
			});
		}

		const token = (payload as { access_token?: string } | null)?.access_token;
		if (!token) {
			return fail(502, {
				error: 'Registration response was incomplete. Please try logging in.',
				fieldErrors: {} as Record<string, string>,
				...values
			});
		}

		setSessionCookie(cookies, token);
		throw redirect(303, redirectTo);
	}
};
