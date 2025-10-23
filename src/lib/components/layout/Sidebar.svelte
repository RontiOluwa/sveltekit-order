<script lang="ts">
	import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';
	import { faXmark, faEllipsisVertical, faPencil } from '@fortawesome/free-solid-svg-icons';
	import { cartStore } from '$lib/stores/cartStore';
	import Footer from './Footer.svelte';
	let { handleSideBar, isOpen } = $props();
</script>

<div class={`relative h-screen ${isOpen ? 'ml-auto w-[80%] bg-white' : ''} bg-white`}>
	<div class="grid grid-cols-3 p-8">
		<span onclick={handleSideBar} role="button" tabindex="0">
			<FontAwesomeIcon icon={faXmark} class="text-(--color-dark-red)" />
		</span>
		<div class="text-center text-sm">
			<span>Order #{Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000}</span>
		</div>
		<div class="text-right">
			<FontAwesomeIcon icon={faEllipsisVertical} class="text-custom-red" />
		</div>
	</div>
	<div class="relative top-[2rem] p-8">
		{#if $cartStore.length === 0}
			<p class="text-center text-sm">No Item Added to Cart Yet</p>
		{:else}
			{#each $cartStore as order}
				<div class="mt-6 grid grid-cols-2" role="button">
					<div class="flex gap-2">
						<p class="text-sm text-gray-500">x{order.quantity}</p>
						<p class="text-custom-dark text-sm">{order.name}</p>
					</div>
					<p class="text-custom-dark text-right text-sm">
						€{(order.price * order.quantity).toFixed(2)}
					</p>
				</div>
			{/each}
		{/if}
	</div>
	<div class="absolute bottom-[0px] w-full">
		<div class="border-b border-gray-100">
			<div class="grid grid-cols-2 p-8">
				<FontAwesomeIcon icon={faPencil} size="sm" />
				<p class="text-right text-sm">
					€{$cartStore.reduce((sum, item) => sum + (item.total ?? 0), 0).toFixed(2)}
				</p>
			</div>
			<Footer parent="sidebar" />
		</div>
	</div>
</div>
