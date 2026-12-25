<script lang="ts">
	import { enhance } from '$app/forms';
	import { Navbar, Footer } from '$components';

	let { data, form } = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>Login | Kada Education</title>
</svelte:head>

<Navbar />

<main class="flex min-h-screen items-center justify-center bg-gray-50 px-4 pt-28 pb-16">
	<div class="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-lg">
		<div class="mb-6 text-center">
			<h1 class="text-2xl font-bold text-gray-900">Welcome back</h1>
			<p class="mt-1 text-sm text-gray-600">
				Log in to access university and specialization comparisons.
			</p>
		</div>

		{#if form?.error}
			<div
				class="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
				role="alert"
			>
				{form.error}
			</div>
		{/if}

		<form
			method="POST"
			use:enhance={() => {
				submitting = true;
				return async ({ update }) => {
					submitting = false;
					await update();
				};
			}}
			class="space-y-4"
		>
			<input type="hidden" name="redirectTo" value={data.redirectTo} />

			<div>
				<label for="identifier" class="mb-1 block text-sm font-medium text-gray-700">
					Email or Phone Number
				</label>
				<input
					id="identifier"
					name="identifier"
					type="text"
					required
					autocomplete="username"
					value={form?.identifier ?? ''}
					placeholder="you@example.com or +91 9876543210"
					class="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
				/>
			</div>

			<div>
				<div class="mb-1 flex items-center justify-between">
					<label for="password" class="block text-sm font-medium text-gray-700">Password</label>
					<a href="/forgot-password" class="text-xs font-medium text-orange-600 hover:underline">
						Forgot password?
					</a>
				</div>
				<input
					id="password"
					name="password"
					type="password"
					required
					autocomplete="current-password"
					placeholder="Enter your password"
					class="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
				/>
			</div>

			<button
				type="submit"
				disabled={submitting}
				class="w-full cursor-pointer rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
			>
				{submitting ? 'Logging in...' : 'Log In'}
			</button>
		</form>

		<p class="mt-6 text-center text-sm text-gray-600">
			Don&apos;t have an account?
			<a
				href="/signup?redirectTo={encodeURIComponent(data.redirectTo)}"
				class="font-semibold text-orange-600 hover:underline"
			>
				Create one
			</a>
		</p>
	</div>
</main>

<Footer />
