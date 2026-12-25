import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { extractApiError, getAuthApiUrl } from '$lib/server/auth';
import { validatePassword } from '$lib/validation';

export const load: PageServerLoad = async ({ url }) => {
	const token = url.searchParams.get('token') ?? '';
	return { token };
};

export const actions: Actions = {
	default: async ({ request, fetch }) => {
		const formData = await request.formData();
		const token = String(formData.get('token') ?? '').trim();
		const new_password = String(formData.get('new_password') ?? '');
		const confirm_password = String(formData.get('confirm_password') ?? '');

		if (!token) {
			return fail(400, { error: 'Reset token is missing. Please request a new reset link.' });
		}
		const passwordError = validatePassword(new_password);
		if (passwordError) {
			return fail(400, { error: passwordError });
		}
		if (new_password !== confirm_password) {
			return fail(400, { error: 'Passwords do not match.' });
		}

		let res: Response;
		try {
			res = await fetch(`${getAuthApiUrl()}/auth/reset-password`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ token, new_password, confirm_password })
			});
		} catch {
			return fail(503, {
				error: 'Unable to reach the authentication server. Please try again shortly.'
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
				error: extractApiError(payload, 'Invalid or expired reset link.')
			});
		}

		const message =
			(payload as { message?: string } | null)?.message ||
			'Your password has been reset. You can now log in.';

		return { success: true, message };
	}
};
