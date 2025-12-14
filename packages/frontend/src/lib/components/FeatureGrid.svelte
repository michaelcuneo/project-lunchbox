<script lang="ts">
	export let features: string[] = [];
</script>

<section class="features">
	<h2>Key Features</h2>

	<div class="grid">
		{#each features as f}
			<div class="feature">{f}</div>
		{/each}
	</div>
</section>

<style>
	.features {
		padding: 100px 10%;
		text-align: center;
	}

	.features h2 {
		color: var(--neon);
		margin-bottom: 40px;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 24px;
	}

	.feature {
		padding: 22px;
		border: 1px solid var(--neon-soft);
		border-radius: 10px;
		background: #0a0a13;
		box-shadow: 0 0 20px #000 inset;
	}

	/* ============ RESPONSIVE: FEATURE GRID ============ */

	@media (max-width: 1024px) {
		.grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 20px;
		}
	}

	@media (max-width: 600px) {
		.grid {
			grid-template-columns: 1fr;
		}

		.feature {
			padding: 18px;
		}
	}
</style>
