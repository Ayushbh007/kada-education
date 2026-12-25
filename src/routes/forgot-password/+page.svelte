<script lang="ts">
	import { enhance } from '$app/forms';
	import { Navbar, Footer } from '$components';

	let { form } = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>Forgot Password | Kada Education</title>
</svelte:head>

<Navbar />

<main class="flex min-h-screen items-center justify-center bg-gray-50 px-4 pt-28 pb-16">
	<div class="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-lg">
		<div class="mb-6 text-center">
			<h1 class="text-2xl font-bold text-gray-900">Forgot your password?</h1>
			<p class="mt-1 text-sm text-gray-600">
				Enter your email address and we&apos;ll send you a link to reset your password.
			</p>
		</div>

		{#if form?.success}
			<div
				class="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
				role="status"
			>
				{form.message}
			</div>
			<a
				href="/login"
				class="mt-2 block w-full rounded-lg bg-orange-500 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-orange-600"
			>
				Back to Login
			</a>
		{:else}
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
				<div>
					<label for="email" class="mb-1 block text-sm font-medium text-gray-700">
						Registered Email
					</label>
					<input
						id="email"
						name="email"
						type="email"
						required
						autocomplete="email"
						value={form?.email ?? ''}
						placeholder="you@example.com"
						class="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
					/>
				</div>

				<button
					type="submit"
					disabled={submitting}
					class="w-full cursor-pointer rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
				>
					{submitting ? 'Sending link...' : 'Send Reset Link'}
				</button>
			</form>

			<p class="mt-6 text-center text-sm text-gray-600">
				Remember your password?
				<a href="/login" class="font-semibold text-orange-600 hover:underline">Log in</a>
			</p>
		{/if}
	</div>
</main>

<Footer />
