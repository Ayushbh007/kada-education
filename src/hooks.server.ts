import type { Handle } from '@sveltejs/kit';
import { SESSION_COOKIE, clearSessionCookie, getSessionUser } from '$lib/server/auth';

const LEGACY_REDIRECTS: Record<string, string> = {
	'/ourwhy': '/about-us',
	'/program': '/online-degree-programs',
	'/compare': '/compare-online-mba-universities',
	'/compare/results': '/compare-online-mba-universities/results',
	'/compare/courses': '/online-mba-specializations',
	'/compare/specialization': '/online-mba-specializations',
	'/compare/specializations': '/online-mba-specializations',
	'/faqs': '/online-mba-faqs',
	'/contact': '/contact-us',
	'/landingpage/lpu': '/online-mba/lpu',
	'/landingpage/uttranchal': '/online-mba/uttaranchal-university',
	'/landingpage/nmims': '/online-mba/nmims',
	'/landingpage/ignou': '/online-mba/ignou',
	'/landingpage/graphicera': '/online-mba/graphic-era-university',
	'/landingpage/gla': '/online-mba/gla-university',
	'/landingpage/manipal': '/online-mba/manipal-university',
	'/landingpage/shoolini': '/online-mba/shoolini-university',
	'/landingpage/amity': '/online-mba/amity-university',
	'/landingpage/dy': '/online-mba/dy-patil-university'
};

export const handle: Handle = async ({ event, resolve }) => {
	const rawPath = event.url.pathname.toLowerCase();
	const normalizedPath = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;
	const redirectTarget = LEGACY_REDIRECTS[normalizedPath];
	if (redirectTarget) {
		return new Response(null, {
			status: 301,
			headers: {
				location: `${redirectTarget}${event.url.search}`
			}
		});
	}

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
