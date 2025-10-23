<script lang="ts">
	import { categoryStore } from '$lib/stores/categoryStore';
	let { activeTab, updateActiveTab } = $props();
</script>

<div class="overflow-hidden bg-white">
	<div class="no-scrollbar w-full overflow-x-auto overscroll-none">
		<div class="flex min-w-max justify-center">
			<button
				class="flex cursor-pointer items-center border-b-2 px-6 py-4 text-sm font-medium {activeTab ===
				0
					? 'text-(--color-dark-blue)'
					: 'border-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-800'}"
				onclick={() => updateActiveTab(0)}
			>
				<span>All Items</span>
			</button>
			{#each $categoryStore as tab}
				<button
					class="flex cursor-pointer items-center border-b-2 px-6 py-4 text-sm font-medium transition-all {activeTab ===
					tab.id
						? 'text-(--color-dark-blue)'
						: 'border-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-800'}"
					onclick={() => updateActiveTab(tab.id)}
				>
					<span>{tab.name}</span>
				</button>
			{/each}
		</div>
	</div>
</div>
