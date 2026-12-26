<script lang="ts">
	import { goto } from '$app/navigation';

	let formData = {
		name: '',
		email: '',
		contactNo: ''
	};

	let errors: { name?: string; email?: string; contactNo?: string } = {};
	let submitError = '';
	let isSubmitting = false;

	function isValidEmail(email: string): boolean {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return emailRegex.test(email);
	}

	function isValidPhone(phone: string): boolean {
		const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
		return phoneRegex.test(phone.replace(/\s/g, ''));
	}

	async function handleSubmit() {
		errors = {};
		submitError = '';

		if (!formData.name.trim()) {
			errors.name = 'Name is required';
		}

		if (!formData.email.trim()) {
			errors.email = 'Email is required';
		} else if (!isValidEmail(formData.email)) {
			errors.email = 'Please enter a valid email address';
		}

		if (!formData.contactNo.trim()) {
			errors.contactNo = 'Contact number is required';
		} else if (!isValidPhone(formData.contactNo)) {
			errors.contactNo = 'Please enter a valid contact number';
		}

		if (Object.keys(errors).length > 0) {
			return;
		}

		isSubmitting = true;

		try {
			const response = await fetch('/api/submit-form', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify(formData)
			});

			const result = await response.json();

			if (result.success) {
				try {
					if (typeof window !== 'undefined') {
						if (window.sessionStorage) {
							window.sessionStorage.setItem('formpopup_session_shown', 'true');
						}
						if (window.localStorage) {
							window.localStorage.setItem('formpopup_auto_shown', 'true');
						}
					}
				} catch {
					// ignore storage errors
				}

				formData = { name: '', email: '', contactNo: '' };
				goto('/thank-you');
			} else {
				submitError = result.error || 'Failed to submit form. Please try again.';
			}
		} catch (error) {
			console.error('Hero form submission error:', error);
			submitError = 'Network error. Please check your connection and try again.';
		} finally {
			isSubmitting = false;
		}
	}
</script>

<div
	class="w-full max-w-[400px] rounded-2xl border border-white/25 bg-white/95 p-5 text-left text-gray-900 shadow-2xl backdrop-blur-md sm:p-6"
>
	<div class="mb-4">
		<h2 class="text-xl font-bold tracking-tight text-gray-900">Get Free Admission Counselling</h2>
		<p class="mt-1 text-xs text-gray-600 sm:text-sm">
			Get fees, eligibility &amp; scholarship details
		</p>
	</div>

	{#if submitError}
		<div
			class="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
			role="alert"
		>
			{submitError}
		</div>
	{/if}

	<form on:submit|preventDefault={handleSubmit} class="space-y-3.5" novalidate>
		<div>
			<label for="hero-enquire-name" class="mb-1 block text-xs font-semibold text-gray-700">
				Full Name
			</label>
			<input
				id="hero-enquire-name"
				type="text"
				bind:value={formData.name}
				placeholder="Enter your full name"
				autocomplete="name"
				class="w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 focus:outline-none {errors.name
					? 'border-red-400'
					: 'border-gray-200'}"
			/>
			{#if errors.name}
				<p class="mt-1 text-xs text-red-600">{errors.name}</p>
			{/if}
		</div>

		<div>
			<label for="hero-enquire-email" class="mb-1 block text-xs font-semibold text-gray-700">
				Email Address
			</label>
			<input
				id="hero-enquire-email"
				type="email"
				bind:value={formData.email}
				placeholder="you@example.com"
				autocomplete="email"
				class="w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 focus:outline-none {errors.email
					? 'border-red-400'
					: 'border-gray-200'}"
			/>
			{#if errors.email}
				<p class="mt-1 text-xs text-red-600">{errors.email}</p>
			{/if}
		</div>

		<div>
			<label for="hero-enquire-phone" class="mb-1 block text-xs font-semibold text-gray-700">
				Phone Number
			</label>
			<input
				id="hero-enquire-phone"
				type="tel"
				bind:value={formData.contactNo}
				placeholder="+91 98765 43210"
				autocomplete="tel"
				class="w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 focus:outline-none {errors.contactNo
					? 'border-red-400'
					: 'border-gray-200'}"
			/>
			{#if errors.contactNo}
				<p class="mt-1 text-xs text-red-600">{errors.contactNo}</p>
			{/if}
		</div>

		<button
			type="submit"
			disabled={isSubmitting}
			class="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-orange-500/25 transition-all duration-200 hover:from-orange-600 hover:to-orange-700 focus:ring-2 focus:ring-orange-500/40 focus:outline-none disabled:cursor-not-allowed disabled:opacity-70"
		>
			{#if isSubmitting}
				<svg class="h-4 w-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
					<circle
						class="opacity-25"
						cx="12"
						cy="12"
						r="10"
						stroke="currentColor"
						stroke-width="4"
					></circle>
					<path
						class="opacity-75"
						fill="currentColor"
						d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
					></path>
				</svg>
				<span>Submitting...</span>
			{:else}
				<span>Request Free Callback</span>
			{/if}
		</button>
	</form>

	<p class="mt-3 text-center text-xs text-gray-500">100% Free Counselling &bull; No Spam</p>
</div>
