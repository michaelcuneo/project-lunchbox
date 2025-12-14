<script lang="ts">
	export let specs: Record<string, string> = {};
</script>

<section class="specs">
	<h2>Specifications</h2>

	<div class="spec-grid">
		{#each Object.entries(specs) as [label, value]}
			<div class="spec">
				<span class="label">{label}</span>
				<span class="value">{value}</span>
			</div>
		{/each}
	</div>
</section>

<style>
	.specs {
		padding: 100px 10%;
	}

	.specs h2 {
		color: var(--neon);
		margin-bottom: 30px;
	}

	.spec-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 18px;
	}

	.spec {
		background: var(--bg-2);
		padding: 18px;
		border-radius: 8px;
		border-left: 3px solid var(--accent);
	}

	.label {
		font-weight: 700;
		color: var(--neon);
	}

	.value {
		display: block;
		margin-top: 4px;
		color: var(--text-dim);
	}

	/* ============ RESPONSIVE: SPECS ============ */

	@media (max-width: 768px) {
		.spec-grid {
			grid-template-columns: 1fr;
		}

		.spec {
			padding: 14px;
		}
	}
</style>
