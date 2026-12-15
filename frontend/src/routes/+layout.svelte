<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const navigation = [
		{ label: 'Home', href: '/' },
		{ label: 'About', href: '/about' },
		{ label: 'All Books', href: '/books' },
		{ label: 'Best Sellers', href: '/best-sellers' },
		{ label: 'My Profile', href: '/profile' },
		{ label: 'Cart', href: '/cart' }
	];
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header class="bg-espresso text-cream shadow-md">
	<div 
		class="mx-auto flex max-w-7xl flex-col
					items-center justify-between gap-5
					px-6 py-6 md:flex-row"
	>
		<a 
			href="/" 
			class="font-heading text-3xl font-bold
						tracking-wide hover:text-caramel"
		>
				The Hunny Pot Bookstore
		</a>

		<nav
			aria-label="Main navigation"
			class="flex flex-wrap items-center
						justify-center gap-6"
		>
			{#each navigation as item}
				<a 
					href={item.href}
					class="text-snm font-medium
								transition-colors duration-200
								hover:text-caramel"
				>
					{item.label}
				</a>
			{/each}
		</nav>
	</div>
</header>

 <main class="min-h-screen">
	{@render children()}
 </main>

 