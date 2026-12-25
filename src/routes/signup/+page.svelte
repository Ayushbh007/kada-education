<script lang="ts">
	import { enhance } from '$app/forms';
	import { Navbar, Footer } from '$components';
	import {
		getPasswordChecks,
		validateEmail,
		validateFullName,
		validatePassword,
		validatePhone
	} from '$lib/validation';

	let { data, form } = $props();

	let fullName = $state('');
	let email = $state('');
	let phone = $state('');
	let password = $state('');
	let confirmPassword = $state('');
	let touched = $state<Record<string, boolean>>({});
	let clientErrors = $state<Record<string, string>>({});
	let submitting = $state(false);

	$effect(() => {
		if (form?.full_name && !fullName) fullName = form.full_name;
		if (form?.email && !email) email = form.email;
		if (form?.phone && !phone) phone = form.phone;
	});

	const passwordChecks = $derived(getPasswordChecks(password));
	const passwordsMatch = $derived(confirmPassword.length > 0 && password === confirmPassword);

	const checkItems = $derived([
		{ label: 'At least 8 characters', ok: passwordChecks.minLength },
		{ label: 'Uppercase letter (A–Z)', ok: passwordChecks.hasUpper },
		{ label: 'Lowercase letter (a–z)', ok: passwordChecks.hasLower },
		{ label: 'Number (0–9)', ok: passwordChecks.hasNumber },
		{ label: 'Special character (@, #, $, !)', ok: passwordChecks.hasSpecial },
		{ label: 'No spaces', ok: passwordChecks.noSpaces }
	]);

	function getFieldError(field: string): string {
		if (clientErrors[field]) return clientErrors[field];
		if (!touched[field] && form?.fieldErrors?.[field]) return form.fieldErrors[field];
		return '';
	}

	function validateField(field: string) {
		touched[field] = true;
		const next = { ...clientErrors };
		let err: string | null = null;

		if (field === 'full_name') err = validateFullName(fullName);
		else if (field === 'email') err = validateEmail(email);
		else if (field === 'phone') err = validatePhone(phone);
		else if (field === 'password') err = validatePassword(password);
		else if (field === 'confirm_password') {
			err = !confirmPassword
				? 'Please confirm your password.'
				: password !== confirmPassword
					? 'Passwords do not match.'
					: null;
		}

		if (err) next[field] = err;
		else delete next[field];
		clientErrors = next;
	}

	function validateAll(): boolean {
		const next: Record<string, string> = {};
		const nameErr = validateFullName(fullName);
		if (nameErr) next.full_name = nameErr;
		const emailErr = validateEmail(email);
		if (emailErr) next.email = emailErr;
		const phoneErr = validatePhone(phone);
		if (phoneErr) next.phone = phoneErr;
		const pwErr = validatePassword(password);
		if (pwErr) next.password = pwErr;
		if (!confirmPassword) next.confirm_password = 'Please confirm your password.';
		else if (password !== confirmPassword) next.confirm_password = 'Passwords do not match.';

		touched = {
			full_name: true,
			email: true,
			phone: true,
			password: true,
			confirm_password: true
		};
		clientErrors = next;
		return Object.keys(next).length === 0;
	}

	function inputClass(field: string): string {
		const hasError = Boolean(getFieldError(field));
		return hasError
			? 'w-full rounded-lg border border-red-400 bg-red-50/30 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
			: 'w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20';
	}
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

		{#if form?.error && Object.keys(clientErrors).length === 0}
			<div
				class="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
				role="alert"
			>
				{form.error}
			</div>
		{/if}

		<form
			method="POST"
			novalidate
			use:enhance={({ cancel }) => {
				if (!validateAll()) {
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
					bind:value={fullName}
					onblur={() => validateField('full_name')}
					oninput={() => touched.full_name && validateField('full_name')}
					placeholder="Enter your full name"
					class={inputClass('full_name')}
				/>
				{#if getFieldError('full_name')}
					<p class="mt-1 text-xs text-red-600">{getFieldError('full_name')}</p>
				{/if}
			</div>

			<div>
				<label for="email" class="mb-1 block text-sm font-medium text-gray-700">Email</label>
				<input
					id="email"
					name="email"
					type="email"
					required
					autocomplete="email"
					bind:value={email}
					onblur={() => validateField('email')}
					oninput={() => touched.email && validateField('email')}
					placeholder="you@gmail.com"
					class={inputClass('email')}
				/>
				{#if getFieldError('email')}
					<p class="mt-1 text-xs text-red-600">{getFieldError('email')}</p>
				{/if}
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
					bind:value={phone}
					onblur={() => validateField('phone')}
					oninput={() => touched.phone && validateField('phone')}
					placeholder="+91 9876543210"
					class={inputClass('phone')}
				/>
				{#if getFieldError('phone')}
					<p class="mt-1 text-xs text-red-600">{getFieldError('phone')}</p>
				{/if}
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
					onblur={() => validateField('password')}
					oninput={() => {
						if (touched.password) validateField('password');
						if (touched.confirm_password) validateField('confirm_password');
					}}
					placeholder="Create a strong password"
					class={inputClass('password')}
				/>
				{#if getFieldError('password')}
					<p class="mt-1 text-xs text-red-600">{getFieldError('password')}</p>
				{/if}

				<ul class="mt-2 grid grid-cols-1 gap-1 rounded-lg border border-gray-100 bg-gray-50 p-2.5 text-xs sm:grid-cols-2">
					{#each checkItems as item}
						<li class="flex items-center gap-1.5 {item.ok ? 'text-green-700' : 'text-gray-500'}">
							<span class="inline-block w-3 text-center font-bold">{item.ok ? '✓' : '•'}</span>
							<span>{item.label}</span>
						</li>
					{/each}
				</ul>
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
					onblur={() => validateField('confirm_password')}
					oninput={() => touched.confirm_password && validateField('confirm_password')}
					placeholder="Re-enter your password"
					class={inputClass('confirm_password')}
				/>
				{#if getFieldError('confirm_password')}
					<p class="mt-1 text-xs text-red-600">{getFieldError('confirm_password')}</p>
				{:else if passwordsMatch}
					<p class="mt-1 text-xs text-green-700">✓ Passwords match</p>
				{/if}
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
