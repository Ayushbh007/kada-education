// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		interface AuthUser {
			id: number;
			full_name: string;
			email: string;
			phone: string;
			created_at?: string;
			last_login_at?: string | null;
		}
		// interface Error {}
		interface Locals {
			user: AuthUser | null;
		}
		interface PageData {
			fees?: import('$lib/fees').FeeMap;
			user?: AuthUser | null;
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
