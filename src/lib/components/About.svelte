<script lang="ts">
	import { onMount } from 'svelte';
	import profileImage from '$lib/assets/pfp.webp';
	import { viewport } from '$lib/actions';

	let imgElement: HTMLImageElement;
	let grayscaleVal = $state(100);

	function updateGrayscale() {
		if (!imgElement) return;

		const rect = imgElement.getBoundingClientRect();
		const imgCenterY = rect.top + rect.height / 2;
		const viewportCenterY = window.innerHeight / 2;

		// Calculate vertical distance from center
		const distY = Math.abs(viewportCenterY - imgCenterY);
		
		// Map distance to grayscale (0% at center, 100% at 400px away)
		const maxDist = 400;
		grayscaleVal = Math.min(100, (distY / maxDist) * 100);
	}

	onMount(() => {
		let frame = 0;
		let nearby = false;
		const handleScroll = () => {
			if (frame || !nearby) return;
			frame = requestAnimationFrame(() => {
				frame = 0;
				updateGrayscale();
			});
		};
		const observer = new IntersectionObserver(([entry]) => {
			nearby = entry.isIntersecting;
			handleScroll();
		});
		observer.observe(imgElement);

		window.addEventListener('scroll', handleScroll);
		window.addEventListener('resize', handleScroll);
		
		// Initial check
		updateGrayscale();

		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', handleScroll);
			window.removeEventListener('resize', handleScroll);
		};
	});

</script>

<section id="about" class="py-10 relative">
<div class="container mx-auto px-6">
    
    <div class="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
        
        <div class="space-y-8 lg:col-span-3 animate-on-scroll" use:viewport>
            <h2 class="text-3xl font-bold font-mono text-white flex items-center gap-4">
                <span class="text-[var(--color-schematic-primary)]">01.</span> About Me
            </h2>
            
            <div class="space-y-6 text-zinc-400 leading-relaxed text-lg">
                <p>
                    I joined <span class="text-[var(--color-schematic-primary)]">Northwood Space</span> as an intern to simulate hardware. Within a few months, I was maintaining software that operators use to monitor equipment and respond to faults. Today I work with hardware engineers and operators to design the services that run our ground stations.
                </p>

                <p>
                    My favorite problems cross disciplines. I taught myself the fundamentals of <span class="text-white">digital signal processing</span> because I wanted to follow a radio signal all the way from an antenna to the bytes an application receives. Knowing what happens along that path helps me decide where to start looking when something goes wrong.
                </p>

                <p>
                    Maintaining software has changed how I write it. I spend more time asking which bits of state I can remove and how another engineer will trace a failure. I want the next person on the problem to have a short path from symptom to cause.
                </p>

                <p>
                    One of my first tools for building computers was a <span class="text-white">PlayStation controller</span>. I used it to wire up <span class="text-[var(--color-schematic-primary)]">Electron</span> gate by gate in Minecraft. Outside work, I still like building things to figure out how they work, from CPU emulators to flight simulators.
                </p>
            </div>
        </div>

        <div class="lg:col-span-2 animate-on-scroll delay-100" use:viewport>
            <div class="relative group max-w-sm mx-auto lg:max-w-s lg:ml-auto">
                <div class="absolute inset-0 border-2 border-[var(--color-schematic-primary)] translate-x-4 translate-y-4 rounded-sm transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
                <div class="relative rounded-sm overflow-hidden bg-zinc-800 border border-zinc-700">
                    <img bind:this={imgElement} src={profileImage} alt="Eli Perez" decoding="async" loading="lazy" class="w-full h-auto" style="filter: grayscale({grayscaleVal}%);" />
                    <div class="absolute inset-0 bg-[var(--color-schematic-primary)]/10 pointer-events-none mix-blend-multiply"></div>
                </div>
            </div>
        </div>
    </div>



</div>
</section>
