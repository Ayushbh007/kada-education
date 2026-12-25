<script lang="ts">
	import { enhance } from '$app/forms';
	import { Navbar, Footer } from '$components';

	let { data, form } = $props();
	let newPassword = $state('');
	let confirmPassword = $state('');
	let clientError = $state('');
	let submitting = $state(false);
</script>

<svelte:head>
	<title>Reset Password | Kada Education</title>
</svelte:head>

<Navbar />

<main class="flex min-h-screen items-center justify-center bg-gray-50 px-4 pt-28 pb-16">
	<div class="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-lg">
		<div class="mb-6 text-center">
			<h1 class="text-2xl font-bold text-gray-900">Set a new password</h1>
			<p class="mt-1 text-sm text-gray-600">Choose a strong password for your account.</p>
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
				Go to Login
			</a>
		{:else if !data.token}
			<div
				class="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
				role="alert"
			>
				This password reset link is missing or invalid. Please request a new one.
			</div>
			<a
				href="/forgot-password"
				class="mt-2 block w-full rounded-lg bg-orange-500 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-orange-600"
			>
				Request New Reset Link
			</a>
		{:else}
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
					if (newPassword.length < 8) {
						clientError = 'New password must be at least 8 characters long.';
						cancel();
						return;
					}
					if (newPassword !== confirmPassword) {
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
				<input type="hidden" name="token" value={data.token} />

				<div>
					<label for="new_password" class="mb-1 block text-sm font-medium text-gray-700">
						New Password
					</label>
					<input
						id="new_password"
						name="new_password"
						type="password"
						required
						minlength="8"
						autocomplete="new-password"
						bind:value={newPassword}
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
						placeholder="Re-enter your new password"
						class="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
					/>
				</div>

				<button
					type="submit"
					disabled={submitting}
					class="w-full cursor-pointer rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
				>
					{submitting ? 'Updating password...' : 'Reset Password'}
				</button>
			</form>
		{/if}
	</div>
</main>

<Footer />
