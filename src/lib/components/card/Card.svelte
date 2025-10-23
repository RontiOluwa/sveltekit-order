<script lang="ts">
	import { scale, fade } from 'svelte/transition';
	import CardContent from './CardContent.svelte';
	import CardImage from './CardImage.svelte';
	import { cartStore } from '$lib/stores/cartStore';
	import { generateOrderId } from '$lib/utils/helper';
	import type { Category } from '$lib/types/category';
	import type { Product } from '$lib/types/products';
	import { getBackgroundColor } from '$lib/utils/helper';

	let { item, cardAction } = $props<{
		item: (Category | Product) & { category?: number };
		cardAction: (id: number) => void;
	}>();

	const bgColor = getBackgroundColor(item.id);

	const isProduct = (item: Product): item is Product => {
		return 'category' in item && item.category !== undefined;
	};

	const addOrder = () => {
		if (!isProduct(item)) return;

		const inCart = $cartStore.filter((x) => x.name === item.name);
		if (inCart.length === 0) {
			cartStore.addOrder({
				id: generateOrderId(),
				name: item.name,
				price: item.cost,
				quantity: 1,
				total: item.cost
			});
		} else {
			cartStore.updateOrder(inCart[0].id);
		}
	};

	const handleClick = () => {
		if (isProduct(item)) {
			addOrder();
		} else {
			cardAction(item.id);
		}
	};

	const handleKeydown = (e: KeyboardEvent) => {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			handleClick();
		}
	};
</script>

<span
	class="relative aspect-square cursor-pointer rounded-2xl bg-cover bg-center p-4 {!isProduct(item)
		? bgColor
		: ''}"
	style={isProduct(item)
		? `background-image: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${item.image})`
		: ''}
	onclick={handleClick}
	onkeydown={handleKeydown}
	in:scale={{ duration: 500 }}
	out:fade={{ duration: 500 }}
	role="button"
	tabindex="0"
	aria-label={isProduct(item) ? `Add ${item.name} to cart` : `View ${item.name} category`}
>
	{#if !isProduct(item)}
		<CardImage icon={item.icon} name={item.name} color={item.color} id={item.id} />
	{/if}

	<CardContent {item} isProduct={isProduct(item)} />
</span>

<style>
</style>
