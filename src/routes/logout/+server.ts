import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { clearSessionCookie } from '$lib/server/auth';

export const POST: RequestHandler = async ({ cookies, locals, request }) => {
	clearSessionCookie(cookies);
	locals.user = null;

	const accept = request.headers.get('accept') ?? '';
	if (accept.includes('application/json')) {
		return new Response(JSON.stringify({ ok: true }), {
			headers: { 'content-type': 'application/json' }
		});
	}

	throw redirect(303, '/');
};
