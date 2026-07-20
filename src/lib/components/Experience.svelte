<script>
	const experiences = [
		{
			id: 1,
			title: "Software Engineer",
			company: "Northwood Space",
			period: "Jul 2026 - Present",
			location: "Los Angeles, CA",
			type: "Full-time",
			description: "Building safety-critical software for ground station infrastructure.",
			highlights: [
				"Build high-fidelity hardware simulators in Rust",
				"Architect and maintain orchestration software for ground site health and bring-up",
				"Work across systems and async Rust to support mission-critical ground operations"
			]
		},
		{
			id: 2,
			title: "Software Engineer Intern",
			company: "Northwood Space",
			period: "Mar 2026 - Jul 2026",
			location: "Los Angeles, CA",
			type: "Internship",
			description: "Interned on the ground station software team ahead of converting full-time.",
			highlights: [
				"Contributed to hardware simulators and site orchestration tooling in Rust",
				"Ramped up on safety-critical, low-latency async systems",
				"Converted to a full-time offer after 5 months"
			]
		},
	];

	const education = {
		school: "Southwestern College",
		degree: "A.S. in Computer Science",
		period: "In Progress",
		location: "Chula Vista, CA",
		courses: ["Data Structures & Algorithms", "Object-Oriented Programming", "Computer Architecture"]
	};
    
    import { viewport } from '$lib/actions';
</script>

<section id="experience" class="py-10 relative">
	<div class="container mx-auto px-6">
		<h2 
            class="text-3xl font-bold font-mono text-white flex items-center gap-4 mb-16 animate-on-scroll"
            use:viewport
        >
			<span class="text-[var(--color-schematic-primary)]">04.</span> Experience
		</h2>

		<div class="grid lg:grid-cols-3 gap-8">
			<div class="lg:col-span-2 space-y-8">
				<h3 
                    class="text-xl text-white font-mono uppercase tracking-widest mb-6 border-l-2 border-[var(--color-schematic-primary)] pl-4 animate-on-scroll"
                    use:viewport
                >Work History</h3>
				<div class="relative space-y-8 border-l-2 border-[var(--color-schematic-primary)] ml-3 pl-8">
					{#each experiences as exp, i}
						<div 
                            class="relative animate-on-scroll" 
                            style="transition-delay: {i * 100}ms"
                            use:viewport
                        >
							<!-- Timeline dot -->
							<div class="absolute -left-[41px] top-2 w-5 h-5 bg-zinc-900 border-2 border-[var(--color-schematic-primary)] rounded-full z-10"></div>
							
							<div class="bg-zinc-900/50 border border-zinc-800 p-6 hover:border-[var(--color-schematic-primary)] transition-colors group">
								<div class="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
									<div>
										<h4 class="text-lg font-bold text-white font-mono group-hover:text-[var(--color-schematic-primary)] transition-colors">{exp.title}</h4>
										<p class="text-[var(--color-schematic-primary)] font-mono text-sm">{exp.company}</p>
									</div>
									<div class="text-right">
										<p class="text-zinc-500 font-mono text-xs uppercase">{exp.period}</p>
										<p class="text-zinc-600 font-mono text-xs">{exp.location} • {exp.type}</p>
									</div>
								</div>
								
								<p class="text-zinc-400 mb-4 text-sm">{exp.description}</p>
								
								<ul class="space-y-2">
									{#each exp.highlights as item}
										<li class="flex items-start gap-2 text-zinc-500 text-sm">
											<span class="text-[var(--color-schematic-primary)] mt-1">▹</span>
											<span>{item}</span>
										</li>
									{/each}
								</ul>
							</div>
						</div>
					{/each}
				</div>
			</div>

			<div>
				<h3 
                    class="text-xl text-white font-mono uppercase tracking-widest mb-6 border-l-2 border-[var(--color-schematic-primary)] pl-4 animate-on-scroll delay-200"
                    use:viewport
                >Education</h3>
				<div 
                    class="bg-zinc-900/50 border border-zinc-800 p-6 sticky top-24 animate-on-scroll delay-300"
                    use:viewport
                >
					<div class="mb-6">
						<h4 class="text-lg font-bold text-white font-mono">{education.school}</h4>
						<p class="text-[var(--color-schematic-primary)] font-mono text-sm">{education.degree}</p>
						<div class="flex justify-between items-center mt-2 text-xs text-zinc-500 font-mono">
							<span>{education.period}</span>
							<span>{education.location}</span>
						</div>
					</div>

					<div class="space-y-4">
						<div>
							<p class="text-zinc-500 text-xs uppercase tracking-wider mb-2">Key Coursework</p>
							<div class="flex flex-wrap gap-2">
								{#each education.courses as course}
									<span class="px-2 py-1 bg-zinc-800 text-zinc-300 text-xs font-mono border border-zinc-700">
										{course}
									</span>
								{/each}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
