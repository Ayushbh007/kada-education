<script lang="ts">
	import { Navbar, Footer } from '$components';

	let { data } = $props();
	let loggingOut = $state(false);

	const initials = $derived.by(() => {
		const name = data.profileUser?.full_name?.trim() ?? '';
		if (!name) return 'U';
		return name
			.split(/\s+/)
			.slice(0, 2)
			.map((part) => part[0]?.toUpperCase() ?? '')
			.join('');
	});

	function formatDateTime(value?: string | null): string {
		if (!value) return '—';
		const date = new Date(value);
		if (Number.isNaN(date.getTime())) return value;
		return date.toLocaleString('en-IN', {
			dateStyle: 'medium',
			timeStyle: 'short'
		});
	}

	function formatDevice(ua?: string | null): string {
		if (!ua) return 'Unknown device';
		if (/Edg\//i.test(ua)) return 'Microsoft Edge';
		if (/Chrome\//i.test(ua)) return 'Google Chrome';
		if (/Firefox\//i.test(ua)) return 'Mozilla Firefox';
		if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) return 'Safari';
		return ua.length > 48 ? `${ua.slice(0, 48)}…` : ua;
	}

	async function handleLogout() {
		if (loggingOut) return;
		loggingOut = true;
		try {
			await fetch('/logout', {
				method: 'POST',
				headers: { accept: 'application/json' }
			});
		} finally {
			window.location.href = '/';
		}
	}
</script>

<svelte:head>
	<title>My Profile | Kada Education</title>
</svelte:head>

<Navbar />

<main class="min-h-screen bg-gray-50 px-4 pt-28 pb-16">
	<div class="mx-auto max-w-3xl space-y-6">
		<!-- Header Card -->
		<section
			class="flex flex-col items-start justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8"
		>
			<div class="flex items-center gap-4">
				<div
					class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-xl font-bold text-white shadow-sm"
					aria-hidden="true"
				>
					{initials}
				</div>
				<div>
					<h1 class="text-2xl font-bold text-gray-900">{data.profileUser.full_name}</h1>
					<p class="text-sm text-gray-600">{data.profileUser.email}</p>
				</div>
			</div>

			<button
				type="button"
				onclick={handleLogout}
				disabled={loggingOut}
				class="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
			>
				{loggingOut ? 'Logging out...' : 'Logout'}
			</button>
		</section>

		<!-- Account Details -->
		<section class="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
			<h2 class="mb-5 text-lg font-bold text-gray-900">Account Details</h2>

			<dl class="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<div class="rounded-xl border border-gray-100 bg-gray-50/70 p-4">
					<dt class="text-xs font-medium tracking-wide text-gray-500 uppercase">Full Name</dt>
					<dd class="mt-1 text-sm font-semibold text-gray-900">{data.profileUser.full_name}</dd>
				</div>

				<div class="rounded-xl border border-gray-100 bg-gray-50/70 p-4">
					<dt class="text-xs font-medium tracking-wide text-gray-500 uppercase">Email Address</dt>
					<dd class="mt-1 break-all text-sm font-semibold text-gray-900">
						{data.profileUser.email}
					</dd>
				</div>

				<div class="rounded-xl border border-gray-100 bg-gray-50/70 p-4">
					<dt class="text-xs font-medium tracking-wide text-gray-500 uppercase">Phone Number</dt>
					<dd class="mt-1 text-sm font-semibold text-gray-900">{data.profileUser.phone}</dd>
				</div>

				<div class="rounded-xl border border-gray-100 bg-gray-50/70 p-4">
					<dt class="text-xs font-medium tracking-wide text-gray-500 uppercase">Member Since</dt>
					<dd class="mt-1 text-sm font-semibold text-gray-900">
						{formatDateTime(data.profileUser.created_at)}
					</dd>
				</div>

				<div class="rounded-xl border border-gray-100 bg-gray-50/70 p-4 sm:col-span-2">
					<dt class="text-xs font-medium tracking-wide text-gray-500 uppercase">Last Login</dt>
					<dd class="mt-1 text-sm font-semibold text-gray-900">
						{formatDateTime(data.profileUser.last_login_at)}
					</dd>
				</div>
			</dl>
		</section>

		<!-- Quick Actions -->
		<section class="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
			<h2 class="mb-4 text-lg font-bold text-gray-900">Quick Actions</h2>
			<div class="flex flex-wrap gap-3">
				<a
					href="/compare-online-mba-universities"
					class="rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
				>
					Compare Universities
				</a>
				<a
					href="/online-mba-specializations"
					class="rounded-lg border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm font-semibold text-orange-700 transition hover:bg-orange-100"
				>
					Compare Specializations
				</a>
				<a
					href="/forgot-password"
					class="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
				>
					Reset Password
				</a>
			</div>
		</section>

		<!-- Recent Login Activity -->
		{#if data.loginLogs && data.loginLogs.length > 0}
			<section class="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
				<h2 class="mb-4 text-lg font-bold text-gray-900">Recent Login Activity</h2>
				<div class="overflow-x-auto">
					<table class="w-full text-left text-sm">
						<thead>
							<tr class="border-b border-gray-200 text-xs font-semibold tracking-wide text-gray-500 uppercase">
								<th class="py-2.5 pr-4">Date &amp; Time</th>
								<th class="py-2.5 pr-4">Browser</th>
								<th class="py-2.5">IP Address</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-gray-100">
							{#each data.loginLogs as log (log.id)}
								<tr>
									<td class="py-3 pr-4 whitespace-nowrap text-gray-900">
										{formatDateTime(log.logged_in_at)}
									</td>
									<td class="py-3 pr-4 text-gray-700">{formatDevice(log.user_agent)}</td>
									<td class="py-3 whitespace-nowrap font-mono text-xs text-gray-600">
										{log.ip_address ?? '—'}
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</section>
		{/if}
	</div>
</main>

<Footer />
