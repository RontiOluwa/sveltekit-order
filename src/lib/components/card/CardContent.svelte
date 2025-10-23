<script lang="ts">
	import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';
	import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
	import type { Category } from '$lib/types/category';
	import type { Product } from '$lib/types/products';
	import { formatPrice } from '$lib/utils/helper';

	let { item, isProduct } = $props<{
		item: (Category | Product) & { category?: number; icon?: string; cost?: number };
		isProduct: boolean;
	}>();
</script>

<div
	class="absolute right-4 bottom-[1rem] left-4 grid grid-cols-[auto_1fr_auto] items-center gap-1"
>
	{#if item.icon}
		<div class="flex hidden items-center justify-center md:block">
			<img src={item.icon} alt="" loading="lazy" class="h-auto w-auto" />
		</div>
	{/if}

	<div class="text-left">
		<span class="text-sm leading-tight text-white">{item.name}</span>
	</div>

	<div class="flex w-full justify-end">
		{#if !isProduct}
			<FontAwesomeIcon icon={faArrowRight} size="sm" class="text-white" />
		{:else if item.cost !== undefined}
			<span class="text-sm leading-tight text-white">{formatPrice(item.cost)}</span>
		{/if}
	</div>
</div>
