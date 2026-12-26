<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	onMount(() => {
		goto('/thank-you', { replaceState: true });
	});
</script>

<svelte:head>
	<title>Redirecting... | Kada Education</title>
</svelte:head>
