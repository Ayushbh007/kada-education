import type { Handle } from '@sveltejs/kit';
import { SESSION_COOKIE, clearSessionCookie, getSessionUser } from '$lib/server/auth';

export const handle: Handle = async ({ event, resolve }) => {
	const token = event.cookies.get(SESSION_COOKIE);
	if (!token) {
		event.locals.user = null;
		return resolve(event);
	}

	const { user, invalidToken } = await getSessionUser(token, event.fetch);
	event.locals.user = user;
	if (invalidToken) {
		clearSessionCookie(event.cookies);
	}

	return resolve(event);
};
