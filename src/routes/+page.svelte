<script lang="ts">
	import Header from '$lib/components/layout/Header.svelte';
	import Sidebar from '$lib/components/layout/Sidebar.svelte';
	import Category from '$lib/components/layout/Category.svelte';
	import Card from '$lib/components/layout/Card.svelte';
	import { categoryStore } from '$lib/stores/categoryStore';
	import { productsStore } from '$lib/stores/productStore';
	import Footer from '$lib/components/layout/Footer.svelte';
	import { onMount } from 'svelte';

	let activeTab: Number = $state(0);
	let isOpen = $state(false);
	let displayItems = $derived(
		activeTab === 0
			? Object.values($productsStore).flat()
			: $productsStore.filter((item) => item.category === activeTab)
	);
	const updateActiveTab = (tab: Number) => {
		activeTab = tab;
	};

	onMount(() => {
		const isLargeScreen = window.matchMedia('(min-width: 1024px)');
		const handleScreenChange = (e) => {
			if (e.matches) {
				isOpen = false;
			}
		};
		isLargeScreen.addEventListener('change', handleScreenChange);
	});
</script>

<div class="h-screen bg-(--color-light-grey)">
	<div class="grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12">
		<div class="md:col-span-9">
			<Header
				handleSideBar={() => {
					isOpen = true;
				}}
			/>
			<Category {activeTab} {updateActiveTab} />
			<div class="w-full p-8">
				<div
					class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
				>
					{#if activeTab == 0}
						{#each $categoryStore as item}
							<Card {item} cardAction={updateActiveTab} />
						{/each}
					{/if}

					{#each displayItems as item}
						<Card {item} cardAction={updateActiveTab} />
					{/each}
				</div>
			</div>
			<Footer parent="index" />
		</div>

		<div
			class={`${isOpen === true ? 'fixed inset-0 !block  w-full bg-[#000000b3]' : 'hidden'} hidden lg:col-span-3 lg:block`}
		>
			<Sidebar
				handleSideBar={() => {
					isOpen = false;
				}}
				{isOpen}
			/>
		</div>
	</div>
</div>
