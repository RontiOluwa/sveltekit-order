<script>
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Tap2</title>
	<link
		href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&amp;display=swap"
		rel="stylesheet"
	/>
</svelte:head>

{@render children?.()}
