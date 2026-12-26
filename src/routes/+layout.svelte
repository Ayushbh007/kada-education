<script lang="ts">
	import '../app.css';
	import Whatsapp from '$lib/components/Whatsapp.svelte';
	import Calling from '$lib/components/Calling.svelte';
	import Instagram from '$lib/components/Instagram.svelte';
	import Formpopup from '$lib/components/modal/Formpopup.svelte';
	// import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();

	let showForm = $state(false);
	let autoOpenTimer: ReturnType<typeof setTimeout> | undefined;

	function openForm() {
		if (autoOpenTimer) {
			clearTimeout(autoOpenTimer);
			autoOpenTimer = undefined;
		}
		try {
			if (typeof window !== 'undefined' && window.sessionStorage) {
				sessionStorage.setItem('formpopup_session_shown', 'true');
			}
		} catch (e) {
			// ignore storage errors
		}
		showForm = true;
	}

	function closeForm() {
		showForm = false;
	}

	function handleFormSubmit(
		event: CustomEvent<{ name: string; email: string; contactNo: string }>
	) {
		console.log('Form submitted with data:', event.detail);
		// Here you can handle the form data, e.g., send to your backend
		// The confirmation modal is now handled within the Formpopup component
	}

	// Listen for popup form open event
	import { onMount } from 'svelte';
	const skipAutoPopupPaths = [
		'/login',
		'/signup',
		'/forgot-password',
		'/reset-password',
		'/thank-you',
		'/thankyou'
	];

	onMount(() => {
		window.addEventListener('openFormPopup', openForm);

		// Auto-dispatch the open event once per browser session.
		// Using sessionStorage (instead of permanent localStorage) prevents
		// returning visitors from having the popup blocked forever.
		try {
			let alreadyShown = false;
			if (typeof window !== 'undefined' && window.sessionStorage) {
				alreadyShown = !!sessionStorage.getItem('formpopup_session_shown');
			}
			const currentPath =
				typeof window !== 'undefined' ? window.location.pathname.toLowerCase() : '';
			const shouldSkip = skipAutoPopupPaths.some((p) => currentPath.startsWith(p));

			if (!alreadyShown && !shouldSkip) {
				// Auto-open the popup 15 seconds after landing, unless already opened or submitted
				autoOpenTimer = setTimeout(() => {
					autoOpenTimer = undefined;
					try {
						if (window.sessionStorage && sessionStorage.getItem('formpopup_session_shown')) {
							return;
						}
					} catch (e) {
						// ignore storage errors
					}
					const pathNow = window.location.pathname.toLowerCase();
					if (skipAutoPopupPaths.some((p) => pathNow.startsWith(p))) {
						return;
					}
					if (!showForm) {
						window.dispatchEvent(new Event('openFormPopup'));
					}
				}, 15000);
			}
		} catch (e) {
			// ignore storage or other errors
		}

		return () => {
			window.removeEventListener('openFormPopup', openForm);
			if (autoOpenTimer) {
				clearTimeout(autoOpenTimer);
				autoOpenTimer = undefined;
			}
		};
	});
</script>

<svelte:head>
	<!-- <link rel="icon" href={favicon} /> -->
	<title>Kada Education - Premier University Admission Consulting in India</title>
	<meta
		name="description"
		content="Kada Education provides expert guidance for university admissions with specialized programs for Amity, Manipal, and Shoolini universities. Get personalized counseling and secure your academic future."
	/>

	<!-- Open Graph meta tags -->
	<meta
		property="og:title"
		content="Kada Education - Premier University Admission Consulting in India"
	/>
	<meta
		property="og:description"
		content="Kada Education provides expert guidance for university admissions with specialized programs for Amity, Manipal, and Shoolini universities. Get personalized counseling and secure your academic future."
	/>
	<meta
		property="og:image"
		content="https://kadaeducation.com/images/logos/kadaeducationlogo.png"
	/>
	<meta property="og:image:alt" content="Kada Education Logo - University Admission Consulting" />
	<meta property="og:url" content="https://kadaeducation.com/" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Kada Education" />
	<meta property="og:locale" content="en_IN" />

	<!-- Twitter Card meta tags -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta
		name="twitter:title"
		content="Kada Education - Premier University Admission Consulting in India"
	/>
	<meta
		name="twitter:description"
		content="Expert guidance for Amity, Manipal, and Shoolini university admissions with proven success rates."
	/>
	<meta
		property="twitter:image"
		content="https://kadaeducation.com/images/logos/kadaeducationlogo.png"
	/>
	<meta name="twitter:image:alt" content="CollegeWise Logo - University Admission Consulting" />
	<meta name="twitter:site" content="@KadaEducation" />
	<meta name="twitter:creator" content="@KadaEducation" />

	<!-- Additional meta tags for better SEO -->
	<meta name="robots" content="index, follow, max-image-preview:large" />
	<meta name="author" content="Kada Education" />
	<meta
		name="keywords"
		content="university admissions, college consulting, Amity University, Manipal University, Shoolini University, education counseling, admission guidance, higher education, India"
	/>
	<link rel="canonical" href="https://kadaeducation.com/" />

	<!-- Schema.org structured data -->
	<script type="application/ld+json">
		{
			"@context": "https://schema.org",
			"@type": "Organization",
			"name": "Kada Education",
			"url": "https://kadaeducation.com/",
			"logo": "https://kadaeducation.com/images/logos/kadaeducationlogo.png",
			"description": "Kada Education provides expert guidance for university admissions with specialized programs for Amity, Manipal, and Shoolini universities. Get personalized counseling and secure your academic future.",
			"address": {
				"@type": "PostalAddress",
				"streetAddress": "226, Canal Road, Kishanpur",
				"addressLocality": "Dehradun",
				"addressRegion": "Uttarakhand",
				"postalCode": "248142",
				"addressCountry": "IN"
			},
			"sameAs": [
				"https://www.facebook.com/profile.php?id=61581403942931",
				"https://www.instagram.com/kadaeducation/",
				"https://www.linkedin.com/company/kada-education"
			]
		}
	</script>
	<!-- Meta Pixel Code -->
	<script>
		!(function (f, b, e, v, n, t, s) {
			if (f.fbq) return;
			n = f.fbq = function () {
				n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
			};
			if (!f._fbq) f._fbq = n;
			n.push = n;
			n.loaded = !0;
			n.version = '2.0';
			n.queue = [];
			t = b.createElement(e);
			t.async = !0;
			t.src = v;
			s = b.getElementsByTagName(e)[0];
			s.parentNode.insertBefore(t, s);
		})(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
		fbq('init', '2143401096150704');
		fbq('track', 'PageView');
	</script>
	<noscript
		><img
			height="1"
			width="1"
			style="display:none"
			src="https://www.facebook.com/tr?id=2143401096150704&ev=PageView&noscript=1"
		/></noscript
	>
	<!-- End Meta Pixel Code -->
</svelte:head>

{@render children?.()}
<Whatsapp />
<Calling phoneNumber="+919220549335" />
<Instagram />

<!-- Form Popup Modal -->
{#if showForm}
	<Formpopup on:close={closeForm} on:submit={handleFormSubmit} />
{/if}
