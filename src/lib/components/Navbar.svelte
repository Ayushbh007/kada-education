<script>
	import { onMount } from 'svelte';
	import { page } from '$app/stores';

	let isMenuOpen = false;
	let scrolled = false;
	let profileOpen = false;
	let loggingOut = false;
	/** @type {HTMLDivElement | null} */
	let profileMenuRef = null;

	$: user = $page.data?.user ?? null;
	$: firstName = user?.full_name ? user.full_name.trim().split(/\s+/)[0] : '';
	$: initials = user?.full_name
		? user.full_name
				.trim()
				.split(/\s+/)
				.slice(0, 2)
				.map((/** @type {string} */ part) => part[0]?.toUpperCase() ?? '')
				.join('')
		: 'U';

	onMount(() => {
		const handleScroll = () => {
			scrolled = window.scrollY > 10;
		};
		/** @param {MouseEvent} event */
		const handleClickOutside = (event) => {
			if (profileOpen && profileMenuRef && !profileMenuRef.contains(/** @type {Node} */ (event.target))) {
				profileOpen = false;
			}
		};
		/** @param {KeyboardEvent} event */
		const handleKeydown = (event) => {
			if (event.key === 'Escape') {
				profileOpen = false;
			}
		};
		window.addEventListener('scroll', handleScroll);
		document.addEventListener('click', handleClickOutside);
		document.addEventListener('keydown', handleKeydown);
		return () => {
			window.removeEventListener('scroll', handleScroll);
			document.removeEventListener('click', handleClickOutside);
			document.removeEventListener('keydown', handleKeydown);
		};
	});

	function toggleProfile() {
		profileOpen = !profileOpen;
	}

	/** @param {string | null | undefined} value */
	function formatLastLogin(value) {
		if (!value) return '';
		const d = new Date(value);
		if (Number.isNaN(d.getTime())) return '';
		return d.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
	}

	async function handleLogout() {
		if (loggingOut) return;
		loggingOut = true;
		profileOpen = false;
		isMenuOpen = false;
		try {
			await fetch('/logout', {
				method: 'POST',
				headers: { accept: 'application/json' }
			});
		} finally {
			window.location.href = '/';
		}
	}

	function toggleMenu() {
		isMenuOpen = !isMenuOpen;
	}

	function openForm() {
		window.dispatchEvent(new Event('openFormPopup'));
	}

	const navLinks = [
		{ label: 'Home', href: '/' },
		{ label: 'About Us', href: '/about-us' },
		{ label: 'Programs', href: '/online-degree-programs' },
		{ label: 'Compare Universities', href: '/compare-online-mba-universities' },
		{ label: 'Compare Specialization', href: '/online-mba-specializations' },
		{ label: 'FAQ', href: '/online-mba-faqs' },
		{ label: 'Contact Us', href: '/contact-us' }
	];
</script>

<nav class="navbar" class:scrolled>
	<div class="navbar-inner">
		<!-- Logo -->
		<a href="/" class="logo-link">
			<div class="logo">
				<div class="logo-text-group">
					<div class="logo-text">
						<span class="logo-kada">kada</span><span class="logo-education">education</span>
					</div>
					<div class="logo-tagline">Your Future, Our Guidance</div>
				</div>
			</div>
		</a>

		<!-- Desktop Nav Links -->
		<div class="nav-links">
			{#each navLinks as link}
				<a href={link.href} class="nav-link">{link.label}</a>
			{/each}
		</div>

		<!-- CTA Button -->
		<div class="nav-cta">
			{#if user}
				<div class="profile-wrapper" bind:this={profileMenuRef}>
					<button
						type="button"
						class="profile-trigger"
						aria-haspopup="menu"
						aria-expanded={profileOpen}
						on:click={toggleProfile}
					>
						<span class="profile-initials" aria-hidden="true">{initials}</span>
						<span class="profile-trigger-name">Hi, {firstName}</span>
						<svg
							class="profile-chevron"
							class:open={profileOpen}
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
						>
							<path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
						</svg>
					</button>

					{#if profileOpen}
						<div class="profile-dropdown" role="menu" aria-label="User profile menu">
							<div class="profile-dropdown-header">
								<div class="profile-initials lg" aria-hidden="true">{initials}</div>
								<div class="profile-header-text">
									<div class="profile-full-name">{user.full_name}</div>
									<div class="profile-email">{user.email}</div>
								</div>
							</div>

							<div class="profile-meta">
								<div class="profile-meta-row">
									<span class="profile-meta-label">Phone</span>
									<span class="profile-meta-value">{user.phone}</span>
								</div>
								{#if user.last_login_at}
									<div class="profile-meta-row">
										<span class="profile-meta-label">Last login</span>
										<span class="profile-meta-value">{formatLastLogin(user.last_login_at)}</span>
									</div>
								{/if}
							</div>

							<div class="profile-dropdown-actions">
								<a
									href="/profile"
									role="menuitem"
									class="profile-menu-link"
									on:click={() => (profileOpen = false)}
								>
									View Full Profile
								</a>
								<a
									href="/compare-online-mba-universities"
									role="menuitem"
									class="profile-menu-link"
									on:click={() => (profileOpen = false)}
								>
									Compare Universities
								</a>
								<button
									type="button"
									role="menuitem"
									class="profile-menu-logout"
									disabled={loggingOut}
									on:click={handleLogout}
								>
									{loggingOut ? 'Logging out...' : 'Logout'}
								</button>
							</div>
						</div>
					{/if}
				</div>
			{:else}
				<a href="/login" class="auth-link-btn">Login</a>
			{/if}
			<button class="enquire-btn" on:click={openForm}>Enquire Now</button>
		</div>

		<!-- Mobile Hamburger -->
		<button class="hamburger" on:click={toggleMenu} aria-label="Toggle menu">
			{#if !isMenuOpen}
				<svg
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round" />
				</svg>
			{:else}
				<svg
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" />
				</svg>
			{/if}
		</button>
	</div>

	<!-- Mobile Menu -->
	{#if isMenuOpen}
		<div class="mobile-menu">
			{#each navLinks as link}
				<a href={link.href} class="mobile-link" on:click={() => (isMenuOpen = false)}
					>{link.label}</a
				>
			{/each}
			{#if user}
				<div class="mobile-profile-card">
					<div class="mobile-profile-header">
						<span class="profile-initials" aria-hidden="true">{initials}</span>
						<div>
							<div class="profile-full-name">{user.full_name}</div>
							<div class="profile-email">{user.email}</div>
							<div class="profile-email">{user.phone}</div>
						</div>
					</div>
					<div class="mobile-profile-actions">
						<a href="/profile" class="auth-link-btn mobile-profile-btn" on:click={() => (isMenuOpen = false)}>
							My Profile
						</a>
						<button
							type="button"
							class="profile-menu-logout mobile-logout-btn"
							disabled={loggingOut}
							on:click={handleLogout}
						>
							{loggingOut ? 'Logging out...' : 'Logout'}
						</button>
					</div>
				</div>
			{:else}
				<a href="/login" class="mobile-link" on:click={() => (isMenuOpen = false)}>Login</a>
			{/if}
			<button class="enquire-btn mobile-enquire" on:click={openForm}>Enquire Now</button>
		</div>
	{/if}
</nav>

<style>
	.navbar {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 1000;
		background: #ffffff;
		border-bottom: 1px solid rgba(0, 0, 0, 0.06);
		transition: box-shadow 0.3s ease;
	}

	.navbar.scrolled {
		box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
	}

	.navbar-inner {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 24px;
		height: 68px;
		display: flex;
		align-items: center;
		gap: 20px;
	}

	/* Logo */
	.logo-link {
		text-decoration: none;
		display: flex;
		align-items: center;
		flex-shrink: 0;
	}

	.logo {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.logo-img {
		height: 36px;
		width: auto;
		object-fit: contain;
	}

	.logo-text-group {
		display: flex;
		flex-direction: column;
		line-height: 1;
	}

	.logo-text {
		font-size: 20px;
		font-weight: 700;
		letter-spacing: -0.3px;
	}

	.logo-kada {
		color: #f97316;
		font-weight: 800;
		font-size: 20px;
	}

	.logo-education {
		color: #1a1a1a;
		font-weight: 700;
		font-size: 20px;
	}

	.logo-tagline {
		font-size: 10px;
		color: #888;
		font-weight: 400;
		margin-top: 2px;
		letter-spacing: 0.2px;
	}

	/* Desktop Nav Links */
	.nav-links {
		display: flex;
		align-items: center;
		gap: 22px;
		flex: 1;
		justify-content: center;
	}

	.nav-link {
		text-decoration: none;
		color: #374151;
		font-size: 14.5px;
		font-weight: 500;
		position: relative;
		transition: color 0.2s ease;
		white-space: nowrap;
	}

	.nav-link::after {
		content: '';
		position: absolute;
		bottom: -3px;
		left: 0;
		right: 0;
		height: 2px;
		background: #f97316;
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.25s ease;
		border-radius: 2px;
	}

	.nav-link:hover {
		color: #f97316;
	}

	.nav-link:hover::after {
		transform: scaleX(1);
	}

	/* CTA Button */
	.nav-cta {
		flex-shrink: 0;
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.profile-wrapper {
		position: relative;
	}

	.profile-trigger {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		background: #fff;
		border: 1px solid #e5e7eb;
		border-radius: 9999px;
		padding: 4px 12px 4px 4px;
		cursor: pointer;
		transition:
			border-color 0.2s ease,
			box-shadow 0.2s ease;
	}

	.profile-trigger:hover {
		border-color: #f97316;
		box-shadow: 0 2px 10px rgba(249, 115, 22, 0.12);
	}

	.profile-initials {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 30px;
		height: 30px;
		border-radius: 9999px;
		background: #f97316;
		color: #ffffff;
		font-size: 12px;
		font-weight: 700;
		flex-shrink: 0;
	}

	.profile-initials.lg {
		width: 40px;
		height: 40px;
		font-size: 14px;
	}

	.profile-trigger-name {
		font-size: 13.5px;
		font-weight: 600;
		color: #1f2937;
		white-space: nowrap;
	}

	.profile-chevron {
		color: #6b7280;
		transition: transform 0.2s ease;
	}

	.profile-chevron.open {
		transform: rotate(180deg);
	}

	.profile-dropdown {
		position: absolute;
		top: calc(100% + 10px);
		right: 0;
		width: 280px;
		background: #ffffff;
		border: 1px solid #e5e7eb;
		border-radius: 14px;
		box-shadow: 0 12px 32px rgba(15, 23, 42, 0.14);
		overflow: hidden;
		z-index: 1200;
	}

	.profile-dropdown-header {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 14px 16px;
		background: #fff7ed;
		border-bottom: 1px solid #fed7aa;
	}

	.profile-header-text {
		min-width: 0;
	}

	.profile-full-name {
		font-size: 14px;
		font-weight: 700;
		color: #111827;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.profile-email {
		font-size: 12px;
		color: #6b7280;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.profile-meta {
		padding: 12px 16px;
		border-bottom: 1px solid #f3f4f6;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.profile-meta-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		font-size: 12.5px;
	}

	.profile-meta-label {
		color: #6b7280;
	}

	.profile-meta-value {
		color: #111827;
		font-weight: 500;
		text-align: right;
	}

	.profile-dropdown-actions {
		padding: 8px;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.profile-menu-link,
	.profile-menu-logout {
		display: block;
		width: 100%;
		text-align: left;
		padding: 9px 12px;
		border-radius: 8px;
		font-size: 13.5px;
		font-weight: 500;
		text-decoration: none;
		background: transparent;
		border: none;
		cursor: pointer;
		transition: background 0.15s ease, color 0.15s ease;
	}

	.profile-menu-link {
		color: #374151;
	}

	.profile-menu-link:hover {
		background: #f3f4f6;
		color: #111827;
	}

	.profile-menu-logout {
		color: #b91c1c;
	}

	.profile-menu-logout:hover {
		background: #fef2f2;
	}

	.profile-menu-logout:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}

	.auth-link-btn {
		text-decoration: none;
		color: #374151;
		background: transparent;
		border: 1px solid #d1d5db;
		padding: 9px 14px;
		border-radius: 6px;
		font-size: 14px;
		font-weight: 500;
		cursor: pointer;
		white-space: nowrap;
		transition:
			border-color 0.2s ease,
			color 0.2s ease;
	}

	.auth-link-btn:hover {
		border-color: #f97316;
		color: #f97316;
	}

	.mobile-profile-card {
		margin-top: 8px;
		padding: 12px;
		border: 1px solid #e5e7eb;
		border-radius: 12px;
		background: #f9fafb;
	}

	.mobile-profile-header {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 10px;
	}

	.mobile-profile-actions {
		display: flex;
		gap: 8px;
	}

	.mobile-profile-btn,
	.mobile-logout-btn {
		flex: 1;
		text-align: center;
		padding: 8px 10px;
		font-size: 13.5px;
		border-radius: 8px;
	}

	.mobile-logout-btn {
		border: 1px solid #fecaca;
		background: #fef2f2;
	}

	.enquire-btn {
		background: #f97316;
		color: #ffffff;
		border: none;
		padding: 10px 22px;
		border-radius: 6px;
		font-size: 14.5px;
		font-weight: 600;
		cursor: pointer;
		transition:
			background 0.2s ease,
			transform 0.15s ease,
			box-shadow 0.2s ease;
		white-space: nowrap;
		letter-spacing: 0.1px;
	}

	.enquire-btn:hover {
		background: #ea6c0a;
		transform: translateY(-1px);
		box-shadow: 0 4px 14px rgba(249, 115, 22, 0.4);
	}

	.enquire-btn:active {
		transform: translateY(0);
	}

	/* Hamburger */
	.hamburger {
		display: none;
		background: none;
		border: none;
		cursor: pointer;
		color: #374151;
		padding: 4px;
		margin-left: auto;
	}

	/* Mobile Menu */
	.mobile-menu {
		background: #ffffff;
		border-top: 1px solid #f0f0f0;
		padding: 16px 32px 20px;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.mobile-link {
		text-decoration: none;
		color: #374151;
		font-size: 15px;
		font-weight: 500;
		padding: 12px 0;
		border-bottom: 1px solid #f5f5f5;
		transition: color 0.2s ease;
	}

	.mobile-link:hover {
		color: #f97316;
	}

	.mobile-enquire {
		margin-top: 12px;
		width: 100%;
		padding: 12px;
		border-radius: 8px;
		font-size: 15px;
	}

	@media (max-width: 900px) {
		.nav-links {
			display: none;
		}
		.nav-cta {
			display: none;
		}
		.hamburger {
			display: flex;
		}
		.navbar-inner {
			gap: 0;
		}
	}
</style>
