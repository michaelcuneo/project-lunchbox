<script lang="ts">
	import { addToCart } from '$lib/stores/cart';
	import ProductSpinVideo from '$lib/components/ProductSpinVideo.svelte';
	import FeatureGrid from '$lib/components/FeatureGrid.svelte';
	import SpecsTable from '$lib/components/SpecsTable.svelte';
	import Testimonials from '$lib/components/Testimonials.svelte';
	import lunchbox from '$lib/assets/lunchbox.jpeg';

	export let id: string = 'product';

	const product = {
		id: 'tactile-x',
		name: 'Tactile X — Thermal-Sealed Neon Edition',
		price: 79,
		desc: 'A high-tech lightweight thermal chamber lunchbox with magnetic seals, neon edge illumination, and 14h cold retention.',
		image: lunchbox,
		features: [
			'Thermal-core insulation (14 hours cold retention)',
			'Leak-proof magnetic-seal lid',
			'Three modular compartments',
			'Neon edge illumination strip',
			'Premium reinforced polymer shell',
			'Dishwasher-safe interior modules'
		],
		specs: {
			Material: 'Reinforced Polymer Alloy',
			Weight: '640g',
			Dimensions: '24cm × 16cm × 10cm',
			Capacity: '1.4L',
			Insulation: 'Thermal-Core Gen 3',
			Warranty: 'Lifetime Guarantee'
		}
	};

	function handleAdd() {
		addToCart({
			id: product.id,
			name: product.name,
			price: product.price,
			qty: 1
		});
	}

	const testimonials = [
		{ name: 'Alex R.', quote: 'Keeps my food cold from 6am to 8pm. Unreal.', stars: 5 },
		{ name: 'Keira M.', quote: "Best lunchbox I've ever owned. Looks futuristic.", stars: 5 },
		{ name: 'D. Patel', quote: 'The neon trim is sick. Everyone at work comments on it.', stars: 4 }
	];

	let openFAQ = -1;
</script>

<section {id} class="product-section">
	<div class="viewer">
		<img src={product.image} alt="Lunchbox view" />
	</div>

	<!-- Right: Info -->
	<div class="info">
		<h1>{product.name}</h1>
		<p class="desc">{product.desc}</p>

		<div class="price">${product.price}</div>

		<button onclick={handleAdd}>Add to Cart</button>
	</div>
</section>

<ProductSpinVideo />

<FeatureGrid features={product.features} />

<SpecsTable specs={product.specs} />

<Testimonials items={testimonials} />

<!-- FAQ -->
<section class="faq">
	<h2>FAQ</h2>

	{#each ['Is the lunchbox waterproof?', 'How long does it stay cold?', 'Is it dishwasher safe?', 'Does the neon strip require charging?'] as q, i}
		<div class="item">
			<div
				class="q"
				onclick={() => (openFAQ = openFAQ === i ? -1 : i)}
				onkeydown={() => (openFAQ = openFAQ === i ? -1 : i)}
				tabindex="0"
				role="button"
			>
				{q}
			</div>
			{#if openFAQ === i}
				<div class="a">
					{#if i === 0}Yes — the seals are fully waterproof.{/if}
					{#if i === 1}Up to 14 hours with Thermal-Core Gen 3.{/if}
					{#if i === 2}Yes, all internal modules are dishwasher-safe.{/if}
					{#if i === 3}No — it's passive neon fiber-optic illumination.{/if}
				</div>
			{/if}
		</div>
	{/each}
</section>

<style>
	.product-section {
		display: flex;
		justify-content: center;
		align-items: flex-start;
		padding: 80px 10%;
		gap: 80px;
	}

	.viewer img {
		width: 420px;
		height: auto;
		border-radius: 12px;
		box-shadow: 0 0 22px var(--neon-soft);
		cursor: ew-resize;
	}

	.viewer img:hover {
		transform: scale(1.02);
	}

	.viewer {
		user-select: none;
	}

	.viewer:hover {
		filter: drop-shadow(0 0 18px var(--neon));
	}

	.viewer:active img {
		opacity: 0.85;
	}

	.viewer {
		overflow: hidden;
	}
	.viewer:hover img {
		transition: 0.15s;
	}

	.product-section .info {
		max-width: 460px;
	}

	h1 {
		font-size: 42px;
		color: var(--neon);
		text-shadow: 0 0 18px var(--neon-soft);
	}

	.desc {
		color: var(--text-dim);
		margin-top: 12px;
		font-size: 18px;
		line-height: 1.5;
	}

	.price {
		margin: 20px 0 30px;
		font-size: 28px;
		color: var(--text);
	}

	/* Features */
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

	/* Specs */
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

	.spec .label {
		font-weight: 700;
		color: var(--neon);
	}

	.spec .value {
		display: block;
		margin-top: 4px;
		color: var(--text-dim);
	}

	/* FAQ */
	.faq {
		padding: 100px 10%;
	}

	.faq h2 {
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
	} /* ============ RESPONSIVE: PRODUCT PAGE ============ */

	@media (max-width: 1024px) {
		.product-section {
			gap: 40px;
			padding: 60px 5%;
		}

		.viewer img {
			width: 340px;
		}

		.product-section .info {
			max-width: 380px;
		}
	}

	@media (max-width: 768px) {
		.product-section {
			flex-direction: column;
			text-align: center;
		}

		.viewer img {
			width: 80%;
			max-width: 360px;
			margin: 0 auto;
		}

		.price {
			font-size: 24px;
		}

		.grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 16px;
		}
	}

	@media (max-width: 480px) {
		.product-section {
			padding: 40px 5%;
		}

		.viewer img {
			width: 100%;
		}

		.grid {
			grid-template-columns: 1fr;
			gap: 14px;
		}

		.spec-grid {
			grid-template-columns: 1fr;
			padding-bottom: 20px;
		}
	}
</style>
