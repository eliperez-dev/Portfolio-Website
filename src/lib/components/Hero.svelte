<script lang="ts">
	import { onMount } from 'svelte';
	import CpuEmulator from '$lib/components/CpuEmulator.svelte';

	let displayText = $state('');
	let showDetails = $state(false);
	const fullText = "Hello, I'm Eli Perez";

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			displayText = fullText;
			showDetails = true;
			return;
		}

		const reveal = setTimeout(() => (showDetails = true), 500);
		let currentIndex = 0;
		const interval = setInterval(() => {
			displayText = fullText.slice(0, ++currentIndex);
			if (currentIndex === fullText.length) clearInterval(interval);
		}, 100);

		return () => {
			clearInterval(interval);
			clearTimeout(reveal);
		};
	});
</script>

<section class="min-h-screen flex items-center pt-24 pb-12 relative overflow-hidden">
	<div class="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
		<!-- Left Panel: Intro (5 Columns) -->
		<div class="lg:col-span-5 flex flex-col gap-6">
			<div>
				<h1 class="relative text-[clamp(2.5rem,12vw,3.75rem)] leading-none max-w-[11ch] font-bold text-white font-mono tracking-tight mb-4">
					<span class="opacity-0">{fullText}<span aria-hidden="true">|</span></span>
					<span aria-hidden="true" class="absolute inset-0">{displayText}<span class="motion-safe:animate-pulse text-[var(--color-schematic-primary)]">|</span></span>
				</h1>
				<div class="h-1 w-20 bg-[var(--color-schematic-primary)] mb-6"></div>
				<p class="text-xl sm:text-2xl text-zinc-300 font-medium font-sans">
					Systems Software Engineer
				</p>
			</div>

			<div class="space-y-3 text-lg text-zinc-400 leading-relaxed font-sans max-w-lg animate-on-scroll delay-100" class:viewport-enter={showDetails}>
				<p class="text-zinc-200">I build software that models, tests and operates physical systems.</p>
				<p>At Northwood Space, I work on simulation, distributed control and automated verification for satellite ground infrastructure.</p>
			</div>

			<dl class="grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 font-mono text-[13px] xl:text-sm text-zinc-400 border-l-2 border-zinc-800 pl-4 animate-on-scroll delay-200" class:viewport-enter={showDetails}>
				<dt class="text-[var(--color-schematic-primary)]">CURRENT</dt>
				<dd>Software Engineer at Northwood Space</dd>
				<dt class="text-[var(--color-schematic-primary)]">LOCATION</dt>
				<dd>Los Angeles, California</dd>
				<dt class="text-[var(--color-schematic-primary)]">FOCUS</dt>
				<dd>Rust · Distributed systems · Simulation</dd>
			</dl>

			<div class="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2 text-center text-sm font-mono font-bold uppercase tracking-wider animate-on-scroll delay-300" class:viewport-enter={showDetails}>
				<a href="#experience" class="px-5 py-3 bg-[var(--color-schematic-primary)] text-black hover:bg-white transition-all motion-safe:hover:scale-105">
					My Experience
				</a>
				<a href="#projects" class="px-5 py-3 border border-zinc-700 text-white hover:border-[var(--color-schematic-primary)] hover:text-[var(--color-schematic-primary)] transition-colors">
					Explore Projects
				</a>
			</div>
		</div>

		<!-- Right Panel: Emulator (7 Columns) -->
		<figure class="lg:col-span-7 min-w-0 w-full relative">
            <!-- decorative "bracket" lines -->
            <div class="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-zinc-800 hidden lg:block"></div>
            <div class="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-zinc-800 hidden lg:block"></div>
            
			<div class="bg-zinc-950/50 backdrop-blur-sm rounded-lg overflow-hidden border border-zinc-800 shadow-2xl shadow-black/50">
                <div class="bg-zinc-900 px-4 py-2 border-b border-zinc-800 flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-red-500/20 border border-red-500"></div>
                        <div class="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500"></div>
                        <div class="w-3 h-3 rounded-full bg-green-500/20 border border-green-500"></div>
                    </div>
                    <div class="text-xs font-mono text-zinc-400">cpu-emulator.wasm</div>
                </div>
				<CpuEmulator />
			</div>
			<figcaption class="mt-4 text-sm text-zinc-400 leading-relaxed">
				<span class="font-mono text-[var(--color-schematic-primary)]">Electron</span> is an 8-bit CPU I designed from scratch with redstone in Minecraft. My Rust emulator runs it here in your browser via WebAssembly.
			</figcaption>
		</figure>
	</div>
</section>
