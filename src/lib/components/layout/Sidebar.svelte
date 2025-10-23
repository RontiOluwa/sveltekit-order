<script lang="ts">
	import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';
	import { faXmark, faEllipsisVertical, faPencil } from '@fortawesome/free-solid-svg-icons';
	import { cartStore } from '$lib/stores/cartStore';
	import Footer from './Footer.svelte';
	import { generateOrderId, formatPrice } from '$lib/utils/helper';
	let { handleSideBar, isOpen } = $props();
</script>

<div class={`relative h-screen ${isOpen ? 'ml-auto w-[80%] bg-white' : ''} bg-white`}>
	<div class="grid grid-cols-3 p-8">
		<span
			onclick={handleSideBar}
			role="button"
			tabindex="0"
			onkeydown={(e) => e.key === 'Enter' && handleSideBar()}
		>
			<FontAwesomeIcon icon={faXmark} class="text-(--color-dark-red)" />
		</span>
		<div class="text-center text-sm">
			<span>Order #{generateOrderId()}</span>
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
				<div class="mt-6 grid grid-cols-2">
					<div class="flex gap-2">
						<p class="text-sm text-gray-500">x{order.quantity}</p>
						<p class="text-custom-dark text-sm">{order.name}</p>
					</div>
					<p class="text-custom-dark text-right text-sm">
						{formatPrice(order.price * order.quantity)}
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
					{formatPrice($cartStore.reduce((sum, item) => sum + (item.total ?? 0), 0))}
				</p>
			</div>
			<Footer parent="sidebar" />
		</div>
	</div>
</div>
