<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import Header from '$lib/components/Header.svelte';

	let { children } = $props();
	const description = 'I’m Eli Perez, a software engineer at Northwood Space. I build Rust services, hardware simulators and automated tests for satellite ground systems.';
</script>

<svelte:head>
	<title>Eli Perez | Systems Software Engineer</title>
	<meta name="description" content={description} />
	<meta name="author" content="Eli Perez" />
	
	<!-- Open Graph / Facebook -->
	<meta property="og:type" content="website" />
	<meta property="og:title" content="Eli Perez | Systems Software Engineer" />
	<meta property="og:description" content={description} />
	
	<!-- Twitter -->
	<meta property="twitter:card" content="summary_large_image" />
	<meta property="twitter:title" content="Eli Perez | Systems Software Engineer" />
	<meta property="twitter:description" content={description} />

	<link rel="icon" href={favicon} />
</svelte:head>

<Header />
{@render children()}
