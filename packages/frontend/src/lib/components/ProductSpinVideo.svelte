<script lang="ts">
	import lunchboxSpin from '$lib/assets/lunchbox.mov';
	export let src: string = lunchboxSpin;
</script>

<div class="spin-wrapper">
	<video autoplay muted loop playsinline preload="auto" {src}></video>
</div>

<style>
	.spin-wrapper {
		width: 100%;
		max-width: 480px;
		margin: 0 auto;
		border-radius: 12px;
		overflow: hidden;
		border: 1px solid var(--neon-soft);
		box-shadow: 0 0 30px var(--neon-soft);
		background: #0c0c12;
	}

	video {
		width: 100%;
		display: block;
		border-radius: 12px;
	}

	@media (max-width: 480px) {
		.spin-wrapper {
			max-width: 100%;
		}
	}
</style>
