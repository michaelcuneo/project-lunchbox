<script lang="ts">
	let { children } = $props();

	import '../styles/global.css';
	import CartDrawer from '$lib/components/CartDrawer.svelte';
	import { cartOpen } from '$lib/stores/cart';

	let mobileOpen = $state(false);
</script>

<nav class="neon-nav">
	<div class="logo">LUNCHBOX X</div>

	<!-- Desktop Nav -->
	<div class="right desktop-links">
		<a href="/">Home</a>
		<a href="#" onclick={() => cartOpen.set(true)}>Cart</a>
	</div>

	<!-- Burger -->
	<div
		class="burger"
		onclick={() => (mobileOpen = !mobileOpen)}
		onkeydown={() => (mobileOpen = !mobileOpen)}
		tabindex="0"
		role="button"
	>
		<div class="line" class:open={mobileOpen}></div>
		<div class="line" class:open={mobileOpen}></div>
		<div class="line" class:open={mobileOpen}></div>
	</div>
</nav>

<!-- Mobile Menu -->
<div class="mobile-menu" class:open={mobileOpen}>
	<a href="/" onclick={() => (mobileOpen = false)}>Home</a>
	<a
		href="#"
		onclick={() => {
			cartOpen.set(true);
			mobileOpen = false;
		}}>Cart</a
	>
</div>

{@render children()}
<CartDrawer />

<style>
	.neon-nav {
		width: 100%;
		padding: 20px 40px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		background: var(--bg-2);
		position: sticky;
		top: 0;
		z-index: 100;
		box-shadow: 0 0 25px #000;
	}

	.logo {
		font-size: 22px;
		font-weight: 700;
		color: var(--neon);
		text-shadow: 0 0 12px var(--neon-soft);
	}

	.desktop-links {
		display: flex;
	}

	.desktop-links a {
		margin-left: 24px;
		color: var(--text);
	}

	.desktop-links a:hover {
		color: var(--neon);
	}

	/* Burger Button */
	.burger {
		display: none;
		width: 32px;
		height: 24px;
		flex-direction: column;
		justify-content: space-between;
		cursor: pointer;
	}

	.burger .line {
		width: 100%;
		height: 3px;
		background: var(--text);
		transition: 0.3s ease;
		box-shadow: 0 0 10px var(--neon-soft);
	}

	.burger .line.open:nth-child(1) {
		transform: translateY(9px) rotate(45deg);
	}
	.burger .line.open:nth-child(2) {
		opacity: 0;
	}
	.burger .line.open:nth-child(3) {
		transform: translateY(-9px) rotate(-45deg);
	}

	/* Mobile Menu Drawer */
	.mobile-menu {
		position: fixed;
		top: 0;
		right: -260px;
		width: 260px;
		height: 100vh;
		background: #0c0c14;
		padding: 80px 30px;
		display: flex;
		flex-direction: column;
		gap: 30px;
		box-shadow: -2px 0 20px #000;
		transition: right 0.3s ease;
		z-index: 900;
	}

	.mobile-menu.open {
		right: 0;
	}

	.mobile-menu a {
		color: var(--neon);
		font-size: 20px;
		text-shadow: 0 0 10px var(--neon-soft);
	}

	/* Responsive Behavior */
	@media (max-width: 768px) {
		.desktop-links {
			display: none;
		}
		.burger {
			display: flex;
		}
	}
</style>
