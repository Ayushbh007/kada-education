<script lang="ts">
	import { enhance } from '$app/forms';
	import { Navbar, Footer } from '$components';

	let { data, form } = $props();
	let password = $state('');
	let confirmPassword = $state('');
	let clientError = $state('');
	let submitting = $state(false);
</script>

<svelte:head>
	<title>Create Account | Kada Education</title>
</svelte:head>

<Navbar />

<main class="flex min-h-screen items-center justify-center bg-gray-50 px-4 pt-28 pb-16">
	<div class="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-lg">
		<div class="mb-6 text-center">
			<h1 class="text-2xl font-bold text-gray-900">Create your account</h1>
			<p class="mt-1 text-sm text-gray-600">
				Sign up to compare universities, fees, and specializations.
			</p>
		</div>

		{#if clientError || form?.error}
			<div
				class="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
				role="alert"
			>
				{clientError || form?.error}
			</div>
		{/if}

		<form
			method="POST"
			use:enhance={({ cancel }) => {
				clientError = '';
				if (password.length < 8) {
					clientError = 'Password must be at least 8 characters long.';
					cancel();
					return;
				}
				if (password !== confirmPassword) {
					clientError = 'Passwords do not match.';
					cancel();
					return;
				}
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
				<label for="full_name" class="mb-1 block text-sm font-medium text-gray-700">
					Full Name
				</label>
				<input
					id="full_name"
					name="full_name"
					type="text"
					required
					minlength="2"
					autocomplete="name"
					value={form?.full_name ?? ''}
					placeholder="Enter your full name"
					class="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
				/>
			</div>

			<div>
				<label for="email" class="mb-1 block text-sm font-medium text-gray-700">Email</label>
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

			<div>
				<label for="phone" class="mb-1 block text-sm font-medium text-gray-700">
					Phone Number
				</label>
				<input
					id="phone"
					name="phone"
					type="tel"
					required
					autocomplete="tel"
					value={form?.phone ?? ''}
					placeholder="+91 9876543210"
					class="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
				/>
			</div>

			<div>
				<label for="password" class="mb-1 block text-sm font-medium text-gray-700">Password</label>
				<input
					id="password"
					name="password"
					type="password"
					required
					minlength="8"
					autocomplete="new-password"
					bind:value={password}
					placeholder="At least 8 characters"
					class="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
				/>
			</div>

			<div>
				<label for="confirm_password" class="mb-1 block text-sm font-medium text-gray-700">
					Confirm Password
				</label>
				<input
					id="confirm_password"
					name="confirm_password"
					type="password"
					required
					minlength="8"
					autocomplete="new-password"
					bind:value={confirmPassword}
					placeholder="Re-enter your password"
					class="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
				/>
			</div>

			<button
				type="submit"
				disabled={submitting}
				class="w-full cursor-pointer rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
			>
				{submitting ? 'Creating account...' : 'Sign Up'}
			</button>
		</form>

		<p class="mt-6 text-center text-sm text-gray-600">
			Already have an account?
			<a
				href="/login?redirectTo={encodeURIComponent(data.redirectTo)}"
				class="font-semibold text-orange-600 hover:underline"
			>
				Log in
			</a>
		</p>
	</div>
</main>

<Footer />
