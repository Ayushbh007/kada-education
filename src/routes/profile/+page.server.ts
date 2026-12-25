import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import {
	SESSION_COOKIE,
	clearSessionCookie,
	getAuthApiUrl
} from '$lib/server/auth';

export interface LoginLogEntry {
	id: number;
	logged_in_at: string;
	ip_address: string | null;
	user_agent: string | null;
}

export const load: PageServerLoad = async ({ locals, cookies, fetch }) => {
	if (!locals.user) {
		throw redirect(303, '/login?redirectTo=%2Fprofile');
	}

	const token = cookies.get(SESSION_COOKIE);
	let profileUser: App.AuthUser = locals.user;
	let loginLogs: LoginLogEntry[] = [];

	if (token) {
		const apiUrl = getAuthApiUrl();
		const headers = { Authorization: `Bearer ${token}` };

		try {
			const meRes = await fetch(`${apiUrl}/auth/me`, { headers });
			if (meRes.status === 401) {
				clearSessionCookie(cookies);
				locals.user = null;
				throw redirect(303, '/login?redirectTo=%2Fprofile');
			}
			if (meRes.ok) {
				profileUser = (await meRes.json()) as App.AuthUser;
			}
		} catch (err) {
			if (err && typeof err === 'object' && 'status' in err && 'location' in err) {
				throw err;
			}
		}

		try {
			const logsRes = await fetch(`${apiUrl}/auth/me/logins`, { headers });
			if (logsRes.ok) {
				loginLogs = (await logsRes.json()) as LoginLogEntry[];
			}
		} catch {
			loginLogs = [];
		}
	}

	return {
		profileUser,
		loginLogs
	};
};
