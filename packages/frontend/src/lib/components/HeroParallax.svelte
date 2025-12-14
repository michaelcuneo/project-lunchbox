<script lang="ts">
	import { onMount } from 'svelte';

	let {
		title = 'LUNCHBOX',
		tagline = 'High-tech. Temperature-Locked. Zero-Leak.'
	}: {
		title: string;
		tagline: string;
	} = $props();

	let section: HTMLElement;

	function update() {
		const scroll: number = window.scrollY;
		section.style.setProperty('--scroll', scroll.toString());
	}

	onMount(() => {
		window.addEventListener('scroll', update);
		return () => window.removeEventListener('scroll', update);
	});
</script>

<section class="hero" bind:this={section}>
	<div class="layer back"></div>
	<div class="layer glow"></div>
	<div class="content">
		<h1>{title}</h1>
		<p>{tagline}</p>
		<a href="/#product"><button>Buy Now</button></a>
	</div>
</section>

<style>
	.hero {
		position: relative;
		width: 100%;
		height: 95vh;
		overflow: hidden;
		background: linear-gradient(180deg, #05050a, #0b0b14);
	}

	.layer {
		position: absolute;
		width: 120%;
		height: 120%;
		top: -10%;
		left: -10%;
		background-size: cover;
	}

	.back {
		background-image: url('/images/neon-grid.jpg');
		opacity: 0.25;
		transform: translateY(calc(var(--scroll, 0) * 0.3));
	}

	.glow {
		background: radial-gradient(circle, var(--neon-soft), transparent 60%);
		mix-blend-mode: screen;
		transform: translateY(calc(var(--scroll, 0) * 0.1));
	}

	.content {
		position: relative;
		text-align: center;
		margin-top: 30vh;
	}

	h1 {
		font-size: 72px;
		font-weight: 800;
		color: var(--neon);
		text-shadow: 0 0 35px var(--neon-soft);
	}

	p {
		font-size: 22px;
		color: var(--text-dim);
	}
</style>
