<script lang="ts">
	import { cart, cartOpen } from '$lib/stores/cart';
	import { goto } from '$app/navigation';

	const total = $derived($cart.reduce((t, i) => t + i.qty * i.price, 0));

	const checkout = async () => {
		const res = await fetch('/api/checkout', {
			method: 'POST',
			body: JSON.stringify($cart),
			headers: { 'content-type': 'application/json' }
		});
		const { url } = await res.json();
		goto(url);
	};
</script>

<div class="drawer" class:open={$cartOpen}>
	<div class="inner">
		<h2>Your Cart</h2>

		{#if $cart.length === 0}
			<p>No items yet.</p>
		{:else}
			{#each $cart as item}
				<div class="row">
					<div>{item.name}</div>
					<div>${item.price} × {item.qty}</div>
				</div>
			{/each}

			<div class="total">Total: ${total}</div>
			<button onclick={checkout}>Checkout</button>
		{/if}

		<div
			class="close"
			onclick={() => cartOpen.set(false)}
			onkeydown={() => cartOpen.set(false)}
			tabindex="0"
			role="button"
		>
			Close
		</div>
	</div>
</div>

<style>
	.drawer {
		position: fixed;
		top: 0;
		right: -380px;
		width: 380px;
		height: 100vh;
		background: var(--bg-2);
		box-shadow: -2px 0 20px #000;
		transition: right 0.3s ease;
		z-index: 1000;
	}

	.drawer.open {
		right: 0;
	}

	.inner {
		padding: 30px;
	}

	.row {
		display: flex;
		justify-content: space-between;
		margin: 12px 0;
	}

	.total {
		margin-top: 20px;
		font-size: 20px;
		color: var(--neon);
	}

	.close {
		margin-top: 25px;
		cursor: pointer;
		color: var(--neon);
	}

	/* ============ CART RESPONSIVE ============ */

	@media (max-width: 480px) {
		.drawer {
			width: 100%;
		}

		.inner {
			padding: 20px;
		}

		.row {
			flex-direction: column;
			align-items: flex-start;
		}

		.total {
			font-size: 18px;
		}
	}
</style>
