import { dev } from '$app/environment';
import { env } from '$env/dynamic/private';
import type { Cookies } from '@sveltejs/kit';

export const SESSION_COOKIE = 'kada_session';

const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

const DEFAULT_PROD_AUTH_API_URL = 'https://kada-education-auth.onrender.com';

export function getAuthApiUrl(): string {
	return (
		env.AUTH_API_URL || (dev ? 'http://127.0.0.1:8000' : DEFAULT_PROD_AUTH_API_URL)
	).replace(/\/+$/, '');
}

export function setSessionCookie(cookies: Cookies, token: string): void {
	cookies.set(SESSION_COOKIE, token, {
		httpOnly: true,
		sameSite: 'lax',
		path: '/',
		secure: !dev,
		maxAge: SESSION_MAX_AGE_SECONDS
	});
}

export function clearSessionCookie(cookies: Cookies): void {
	cookies.delete(SESSION_COOKIE, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: !dev
	});
}

export function safeRedirectPath(raw: string | null | undefined): string {
	if (!raw || !raw.startsWith('/') || raw.startsWith('//')) {
		return '/compare-online-mba-universities';
	}
	return raw;
}

export function forwardClientMeta(request: Request): Record<string, string> {
	const headers: Record<string, string> = {};
	const forwardedFor = request.headers.get('x-forwarded-for');
	if (forwardedFor) {
		headers['x-forwarded-for'] = forwardedFor;
	}
	const userAgent = request.headers.get('user-agent');
	if (userAgent) {
		headers['user-agent'] = userAgent;
	}
	return headers;
}

export interface SessionLookupResult {
	user: App.AuthUser | null;
	invalidToken: boolean;
}

export async function getSessionUser(
	token: string,
	fetchFn: typeof fetch = fetch
): Promise<SessionLookupResult> {
	try {
		const res = await fetchFn(`${getAuthApiUrl()}/auth/me`, {
			headers: {
				Authorization: `Bearer ${token}`
			}
		});

		if (res.status === 401) {
			return { user: null, invalidToken: true };
		}
		if (!res.ok) {
			return { user: null, invalidToken: false };
		}

		const user = (await res.json()) as App.AuthUser;
		return { user, invalidToken: false };
	} catch {
		return { user: null, invalidToken: false };
	}
}

export function extractApiError(payload: unknown, fallback: string): string {
	if (!payload || typeof payload !== 'object') {
		return fallback;
	}
	const detail = (payload as { detail?: unknown }).detail;
	if (typeof detail === 'string' && detail.trim()) {
		return detail;
	}
	if (Array.isArray(detail) && detail.length > 0) {
		const first = detail[0] as { msg?: unknown };
		if (first && typeof first.msg === 'string') {
			return first.msg.replace(/^Value error,\s*/i, '');
		}
	}
	return fallback;
}
