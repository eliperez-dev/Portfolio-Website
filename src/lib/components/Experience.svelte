<script>
	const experiences = [
		{
			id: 1,
			title: "Software Engineer",
			company: "Northwood Space",
			period: "Jul 2026 - Present",
			location: "Los Angeles, CA",
			type: "Full-time",
			description: "On the ground software team, I design and maintain Rust services that monitor equipment and coordinate fault recovery.",
			highlights: [
				"I build simulators so engineers can develop and test against device interfaces before the hardware arrives.",
				"I use Python to automate end-to-end integration tests against simulated ground stations.",
				"I propose designs, review code and help new engineers get started with our simulation and testing tools.",
				"I support deployments remotely, troubleshoot with field crews and write guides for the operators I train."
			]
		},
		{
			id: 2,
			title: "Software Engineer Intern",
			company: "Northwood Space",
			period: "Mar 2026 - Jul 2026",
			location: "Los Angeles, CA",
			type: "Internship",
			description: "I started by implementing individual device interfaces in a hardware simulator.",
			highlights: [
				"I expanded the simulation to let engineers exercise their drivers against several devices working together.",
				"Before moving into the full-time role, I took on maintenance of operational software that the team still uses."
			]
		},
	];

	const principles = [
		{
			title: "Simulate with purpose",
			detail: "I model the behavior that could change the outcome of a test and mock the rest."
		},
		{
			title: "Make failure understandable",
			detail: "I keep state and branching to a minimum and document what happens when a step fails."
		},
		{
			title: "Understand both sides of an interface",
			detail: "When a driver times out, I want to know how long the physical device takes to respond."
		},
		{
			title: "Own the lifecycle",
			detail: "I stay involved through deployment and training so I can learn from the people running the software."
		}
	];
    
    import { viewport } from '$lib/actions';
</script>

<section id="experience" class="py-10 relative">
	<div class="container mx-auto px-6">
		<h2 
            class="text-2xl sm:text-3xl font-bold font-mono text-white flex items-baseline gap-4 mb-10 sm:mb-16 animate-on-scroll"
            use:viewport
        >
			<span class="text-[var(--color-schematic-primary)]">02.</span> Professional Experience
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
							
							<div class="bg-zinc-900/50 border border-zinc-800 p-4 sm:p-6 hover:border-[var(--color-schematic-primary)] transition-colors group">
								<div class="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
									<div>
										<h4 class="text-lg font-bold text-white font-mono group-hover:text-[var(--color-schematic-primary)] transition-colors">{exp.title}</h4>
										<p class="text-[var(--color-schematic-primary)] font-mono text-sm">{exp.company}</p>
									</div>
									<div class="md:text-right">
										<p class="text-zinc-300 font-mono text-xs uppercase">{exp.period}</p>
										<p class="text-zinc-400 font-mono text-xs">{exp.location} • {exp.type}</p>
									</div>
								</div>
								
								<p class="text-zinc-300 mb-4 leading-relaxed">{exp.description}</p>
								
								<ul class="space-y-2">
									{#each exp.highlights as item}
										<li class="flex items-start gap-2 text-zinc-400 text-sm leading-relaxed">
											<span aria-hidden="true" class="text-[var(--color-schematic-primary)]">▹</span>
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
                >Engineering Principles</h3>
				<div class="bg-zinc-900/50 border border-zinc-800 px-6 divide-y divide-zinc-800 lg:sticky lg:top-24 animate-on-scroll delay-300" use:viewport>
					{#each principles as principle}
						<div class="py-5">
							<h4 class="text-base font-bold text-[var(--color-schematic-primary)] font-mono mb-2">{principle.title}</h4>
							<p class="text-zinc-400 leading-relaxed text-sm">{principle.detail}</p>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>
