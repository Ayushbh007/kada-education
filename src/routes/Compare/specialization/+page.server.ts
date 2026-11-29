import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const c1 = url.searchParams.get('c1');
	const c2 = url.searchParams.get('c2');
	let dest = '/Compare/courses';
	if (c1 || c2) {
		const search = new URLSearchParams();
		if (c1) search.set('c1', c1);
		if (c2) search.set('c2', c2);
		dest += `?${search.toString()}`;
	}
	throw redirect(301, dest);
};
