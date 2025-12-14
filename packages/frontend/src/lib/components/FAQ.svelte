<script lang="ts">
	export let faqs: { q: string; a: string }[] = [];
	let open = -1;
</script>

<section class="faq">
	<h2>FAQ</h2>

	{#each faqs as item, i}
		<div class="item">
			<div class="q" role="button" tabindex="0" onclick={() => (open = open === i ? -1 : i)} onkeydown={(e) => e.key === 'Enter' || e.key === ' ' ? (open = open === i ? -1 : i) : null}>
				{item.q}
			</div>

			{#if open === i}
				<div class="a">{item.a}</div>
			{/if}
		</div>
	{/each}
</section>

<style>
	.faq {
		padding: 100px 10%;
	}

	h2 {
		color: var(--neon);
		margin-bottom: 30px;
	}

	.item {
		margin-bottom: 16px;
	}

	.q {
		padding: 14px;
		background: var(--bg-2);
		border-left: 3px solid var(--neon);
		cursor: pointer;
	}

	.a {
		padding: 14px;
		background: #0d0d18;
		border-left: 3px solid var(--accent);
	}

	/* ============ RESPONSIVE: FAQ ============ */

	@media (max-width: 768px) {
		.q,
		.a {
			font-size: 16px;
			padding: 12px;
		}
	}

	@media (max-width: 480px) {
		h2 {
			margin-bottom: 20px;
		}
	}
</style>
