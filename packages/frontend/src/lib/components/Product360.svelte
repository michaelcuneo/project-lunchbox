<script lang="ts">
	export let frames: string[] = [];
	let current = 0;

	function scroll(e: WheelEvent) {
		current += e.deltaY > 0 ? 1 : -1;
		if (current < 0) current = frames.length - 1;
		if (current >= frames.length) current = 0;
	}
</script>

<div class="viewer">
	<img src={frames[current]} alt="360 view" />
</div>

<svelte:window onwheel={scroll} />

<style>
	.viewer {
		width: 420px;
		height: auto;
		overflow: hidden;
		border-radius: 12px;
		border: 1px solid var(--neon-soft);
		padding: 8px;
		background: #0b0b14;
		box-shadow: 0 0 22px var(--neon-soft);
	}

	img {
		width: 100%;
		display: block;
		transition: opacity 0.12s ease;
	}

	.viewer:hover {
		filter: drop-shadow(0 0 18px var(--neon));
	}

	/* ============ RESPONSIVE: 360 VIEWER ============ */

	@media (max-width: 768px) {
		.viewer {
			width: 90%;
			margin: 0 auto;
		}
	}

	@media (max-width: 480px) {
		.viewer {
			padding: 4px;
		}
	}
</style>
