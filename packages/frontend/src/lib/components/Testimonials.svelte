<script lang="ts">
	let { items = [] }: { items: Testimonial[] } = $props();
</script>

<section class="testimonials">
	<h2>Testimonials</h2>

	{#each items as t}
		<div class="card">
			<div class="stars">
				{#each Array(t.stars) as _}
					⭐
				{/each}
			</div>

			<p class="quote">"{t.quote}"</p>
			<div class="name">– {t.name}</div>
		</div>
	{/each}
</section>

<style>
	.testimonials {
		padding: 100px 10%;
		text-align: center;
	}

	h2 {
		color: var(--neon);
		margin-bottom: 30px;
	}

	.card {
		background: #0b0b16;
		padding: 30px;
		margin: 20px auto;
		width: 60%;
		border-radius: 10px;
		box-shadow: 0 0 25px #000;
	}

	.quote {
		color: var(--text);
		font-style: italic;
		margin: 10px 0;
	}

	.name {
		color: var(--text-dim);
		margin-top: 8px;
	}

	/* ============ RESPONSIVE: TESTIMONIALS ============ */

	@media (max-width: 1024px) {
		.card {
			width: 80%;
		}
	}

	@media (max-width: 600px) {
		.card {
			width: 100%;
			padding: 22px;
		}
	}
</style>
