<script lang="ts">
	import { onMount } from 'svelte';

	let { children } = $props();

	onMount(() => {
		const win = window as Window & {
			dataLayer?: unknown[];
			gtag?: (...args: unknown[]) => void;
		};

		if (typeof win.gtag !== 'function') {
			const script = document.createElement('script');
			script.async = true;
			script.src = 'https://www.googletagmanager.com/gtag/js?id=AW-18110852472';
			document.head.appendChild(script);

			win.dataLayer = win.dataLayer || [];
			win.gtag = function () {
				win.dataLayer!.push(arguments);
			};
			win.gtag('js', new Date());
			win.gtag('config', 'AW-18110852472');
		}
	});
</script>

<svelte:head>
	<!-- Google tag (gtag.js) -->
	<script async src="https://www.googletagmanager.com/gtag/js?id=AW-18110852472"></script>
	<script>
		window.dataLayer = window.dataLayer || [];
		function gtag() {
			dataLayer.push(arguments);
		}
		gtag('js', new Date());

		gtag('config', 'AW-18110852472');
	</script>
</svelte:head>

{@render children?.()}
