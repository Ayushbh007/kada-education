import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';
import { extractApiError, getAuthApiUrl } from '$lib/server/auth';

export const actions: Actions = {
	default: async ({ request, fetch }) => {
		const formData = await request.formData();
		const email = String(formData.get('email') ?? '').trim();

		if (!email) {
			return fail(400, { error: 'Please enter your registered email address.', email });
		}

		let res: Response;
		try {
			res = await fetch(`${getAuthApiUrl()}/auth/forgot-password`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email })
			});
		} catch {
			return fail(503, {
				error: 'Unable to reach the authentication server. Please try again shortly.',
				email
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
				error: extractApiError(payload, 'Unable to process your request. Please try again.'),
				email
			});
		}

		const message =
			(payload as { message?: string } | null)?.message ||
			'If an account with that email exists, a password reset link has been sent.';

		return { success: true, message, email };
	}
};
