<script>
    const contactInfo = [
        {
            label: 'Email',
            value: 'eliperez0024@gmail.com',
            link: 'mailto:eliperez0024@gmail.com'
        },
        {
            label: 'LinkedIn',
            value: 'linkedin.com/in/eliperez-dev',
            link: 'https://www.linkedin.com/in/eliperez-dev/'
        },
        {
            label: 'GitHub',
            value: 'github.com/eliperez-dev',
            link: 'https://github.com/eliperez-dev'
        }
    ];

    import { viewport } from '$lib/actions';
</script>

<section id="contact" class="py-10 relative">
    <div class="container mx-auto px-6">
        <h2 
            class="text-3xl font-bold font-mono text-white flex items-center gap-4 mb-16 animate-on-scroll"
            use:viewport
        >
            <span class="text-[var(--color-schematic-primary)]">06.</span> Get In Touch
        </h2>

        <div class="max-w-xl">
            <div class="space-y-8 animate-on-scroll delay-100" use:viewport>
                <div>
                    <h3 class="text-xl text-white font-mono font-bold mb-4">My Links</h3>
                    <div class="space-y-4">
                        {#each contactInfo as info}
                            <div class="bg-zinc-900/50 border border-zinc-800 p-4 hover:border-[var(--color-schematic-primary)] transition-colors group">
                                <div class="text-xs text-zinc-500 uppercase tracking-wider font-mono mb-1">{info.label}</div>
                                {#if info.link}
                                    <a href={info.link} target="_blank" rel="noopener noreferrer" class="text-zinc-300 group-hover:text-[var(--color-schematic-primary)] transition-colors font-mono block">
                                        {info.value}
                                    </a>
                                {:else}
                                    <div class="text-zinc-300 font-mono">{info.value}</div>
                                {/if}
                            </div>
                        {/each}
                    </div>
                </div>
            </div>
        </div>

        <div class="mt-20 pt-8 border-t border-zinc-800 text-center text-zinc-500 font-mono text-sm">
            <p>© 2026 Eli Perez</p>
        </div>
    </div>
</section>
