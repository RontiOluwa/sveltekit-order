<script lang="ts">
	import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';
	import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
	import { fade, scale } from 'svelte/transition';
	let { item, cardAction } = $props();
	import { cartStore } from '$lib/stores/cartStore';
	const fadeInOptions = {
		duration: 1000, // 1 second
		delay: 500 // 0.5 second delay
	};

	const addOrder = () => {
		const inCart = $cartStore.filter((x) => x.name === item.name);
		if (inCart.length === 0) {
			cartStore.addOrder({
				id: Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000,
				name: item.name,
				price: item.cost,
				quantity: 1,
				total: item.cost
			});
		} else {
			cartStore.updateOrder(inCart[0].id);
		}
	};
</script>

<span
	class="cursor-pointer rounded-2xl p-4 {item.color
		? item.id == 1
			? 'bg-(--color-dark-brown)'
			: item.id == 2
				? 'bg-(--color-dark-lemon)'
				: item.id == 3
					? 'bg-(--color-dark-green)'
					: item.id == 4
						? 'bg-(--color-dark-red)'
						: item.id == 5 && 'bg-(--color-dark-purple)'
		: ''} relative aspect-square bg-cover bg-center"
	style={item.category
		? `background-image:  linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${item?.image})`
		: ''}
	onclick={!item.category ? () => cardAction(item.id) : () => addOrder()}
	in:scale={{ duration: 500 }}
	out:fade={{ duration: 500 }}
	role="button"
	tabindex="0"
>
	<div class="absolute top-4 block -translate-x-1/2 md:hidden">
		<img src={item.icon} alt="" />
	</div>
	<div
		class="absolute right-4 bottom-[1rem] left-4 grid grid-cols-[auto_1fr_auto] items-center gap-1"
	>
		{#if item.icon}
			<div class="flex hidden items-center justify-center md:block">
				<img src={item.icon} alt="" />
			</div>
		{/if}

		<div class="text-left">
			<span class="text-sm leading-tight text-white">{item.name}</span>
		</div>
		<div class="flex w-full justify-end">
			{#if !item.category}
				<FontAwesomeIcon icon={faArrowRight} size="sm" class="text-white" />
			{:else}
				<span class="text-sm leading-tight text-white">€{item.cost}</span>
			{/if}
		</div>
	</div>
</span>
